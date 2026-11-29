-- Close the gaps a public security review would flag.
-- Invite and friend codes stay guessable without a per-person limit.
-- The public season count no longer runs as security definer.
-- Contact inserts are limited by email, and the mail function can only
-- forward a row that just passed that limit.

create table if not exists private.attempt_log (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  action text not null check (char_length(action) between 1 and 40),
  created_at timestamptz not null default now()
);
create index if not exists attempt_log_user_action_idx
  on private.attempt_log (user_id, action, created_at desc);
alter table private.attempt_log enable row level security;
revoke all on table private.attempt_log from anon, authenticated;

create or replace function private.consume_attempt(action text, max_count integer, window_seconds integer)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  recent integer;
begin
  if uid is null then
    raise exception 'not signed in';
  end if;
  delete from private.attempt_log
  where user_id = uid
    and attempt_log.action = consume_attempt.action
    and created_at <= now() - (window_seconds * interval '1 second');
  insert into private.attempt_log (user_id, action)
  values (uid, consume_attempt.action);
  select count(*) into recent
  from private.attempt_log
  where user_id = uid
    and attempt_log.action = consume_attempt.action
    and created_at > now() - (window_seconds * interval '1 second');
  if recent > max_count then
    raise exception 'rate limit';
  end if;
end;
$$;
revoke all on function private.consume_attempt(text, integer, integer) from public, anon, authenticated;

create or replace function public.request_friend(code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); target uuid; fid uuid; normalised text := upper(coalesce(code, ''));
begin
  if me is null then raise exception 'not signed in'; end if;
  perform private.consume_attempt('request_friend', 20, 3600);
  if normalised !~ '^[A-F0-9]{8}$' then raise exception 'code not found'; end if;
  if exists (select 1 from public.profiles where id = me and is_child) then raise exception 'child accounts cannot add friends'; end if;
  select p.id into target from public.profiles p join public.privacy_settings s on s.user_id = p.id
    where p.friend_code = normalised and s.discoverable_by_code and not p.is_child;
  if target is null or target = me then raise exception 'code not found'; end if;
  insert into public.friendships (requester_id, addressee_id) values (me, target) returning id into fid;
  return fid;
end; $$;

create or replace function public.join_family(code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); fid uuid; normalised text := upper(coalesce(code, '')); lim int;
begin
  if me is null then raise exception 'not signed in'; end if;
  perform private.consume_attempt('join_family', 20, 3600);
  if normalised !~ '^[A-F0-9]{8}$' then raise exception 'code not found'; end if;
  select id, member_limit into fid, lim from public.families where invite_code = normalised and kind = 'home';
  if fid is null then raise exception 'code not found'; end if;
  if (select count(*) from public.family_members where family_id = fid) >= lim then raise exception 'family is full'; end if;
  insert into public.family_members (family_id, user_id, role, group_role)
  values (fid, me, 'member', 'member') on conflict do nothing;
  return fid;
end; $$;

create or replace function public.join_community(code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); fid uuid; lim int; normalised text := upper(coalesce(code, ''));
begin
  if me is null then raise exception 'not signed in'; end if;
  perform private.consume_attempt('join_community', 20, 3600);
  if normalised !~ '^[A-F0-9]{8}$' then raise exception 'code not found'; end if;
  select id, member_limit into fid, lim from public.families where invite_code = normalised and kind = 'community';
  if fid is null then raise exception 'code not found'; end if;
  if (select count(*) from public.family_members where family_id = fid) >= lim then raise exception 'this church is full'; end if;
  insert into public.family_members (family_id, user_id, role, group_role)
  values (fid, me, 'member', 'member') on conflict do nothing;
  return fid;
end; $$;

create or replace function public.join_prayer_group(code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); gid uuid; normalised text := upper(coalesce(code, ''));
begin
  if me is null then raise exception 'not signed in'; end if;
  perform private.consume_attempt('join_prayer_group', 20, 3600);
  if normalised !~ '^[A-F0-9]{8}$' then raise exception 'code not found'; end if;
  select id into gid from public.prayer_groups where invite_code = normalised;
  if gid is null then raise exception 'code not found'; end if;
  insert into public.prayer_group_members (group_id, user_id, group_role)
  values (gid, me, 'member') on conflict do nothing;
  return gid;
end; $$;

create or replace function public.reset_community_invite(fid uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare next_code text;
begin
  if (select auth.uid()) is null then raise exception 'not signed in'; end if;
  perform private.consume_attempt('reset_community_invite', 10, 3600);
  if private.community_role(fid) not in ('owner', 'admin') then raise exception 'not allowed'; end if;
  next_code := upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 8));
  update public.families set invite_code = next_code where id = fid and kind = 'community';
  return next_code;
end; $$;

revoke all on function public.request_friend(text) from public, anon;
revoke all on function public.join_family(text) from public, anon;
revoke all on function public.join_community(text) from public, anon;
revoke all on function public.join_prayer_group(text) from public, anon;
revoke all on function public.reset_community_invite(uuid) from public, anon;
grant execute on function public.request_friend(text) to authenticated;
grant execute on function public.join_family(text) to authenticated;
grant execute on function public.join_community(text) to authenticated;
grant execute on function public.join_prayer_group(text) to authenticated;
grant execute on function public.reset_community_invite(uuid) to authenticated;

create table if not exists public.season_prayer_totals (
  season_id text not null check (season_id in ('advent-2026', 'christmas-2026', 'lent-2027')),
  day date not null,
  total integer not null default 0 check (total >= 0),
  primary key (season_id, day)
);

insert into public.season_prayer_totals (season_id, day, total)
select season_id, day, count(*)::integer
from public.season_marks
group by season_id, day
on conflict (season_id, day) do update
  set total = excluded.total;

alter table public.season_prayer_totals enable row level security;
revoke all on table public.season_prayer_totals from anon, authenticated;
grant select on table public.season_prayer_totals to anon, authenticated;
drop policy if exists "season totals read" on public.season_prayer_totals;
create policy "season totals read" on public.season_prayer_totals
  for select to anon, authenticated
  using (true);

create or replace function private.adjust_season_total() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.season_prayer_totals as t (season_id, day, total)
    values (new.season_id, new.day, 1)
    on conflict (season_id, day) do update set total = t.total + 1;
    return new;
  end if;
  update public.season_prayer_totals
  set total = greatest(total - 1, 0)
  where season_id = old.season_id and day = old.day;
  return old;
end; $$;
revoke all on function private.adjust_season_total() from public;
grant execute on function private.adjust_season_total() to authenticated;

drop trigger if exists season_marks_total on public.season_marks;
create trigger season_marks_total
  after insert or delete on public.season_marks
  for each row execute function private.adjust_season_total();

create or replace function public.season_prayer_count(p_season text, p_day date) returns integer
language sql stable security invoker set search_path = '' as $$
  select coalesce(
    (select t.total from public.season_prayer_totals t where t.season_id = p_season and t.day = p_day),
    0
  )::integer;
$$;
revoke all on function public.season_prayer_count(text, date) from public;
grant execute on function public.season_prayer_count(text, date) to anon, authenticated;

alter table public.contact_messages add column if not exists emailed_at timestamptz;
create index if not exists contact_messages_email_created_idx
  on public.contact_messages (lower(email), created_at desc);

create or replace function private.limit_contact_messages() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (
    select count(*) from public.contact_messages
    where created_at > now() - interval '1 hour'
  ) >= 30 then
    raise exception 'rate limit';
  end if;
  if (
    select count(*) from public.contact_messages
    where lower(email) = lower(new.email)
      and created_at > now() - interval '1 hour'
  ) >= 3 then
    raise exception 'rate limit';
  end if;
  if new.visitor_key <> '' and (
    select count(*) from public.contact_messages
    where visitor_key = new.visitor_key
      and created_at > now() - interval '1 hour'
  ) >= 3 then
    raise exception 'rate limit';
  end if;
  return new;
end; $$;
revoke all on function private.limit_contact_messages() from public;
grant execute on function private.limit_contact_messages() to anon, authenticated;
