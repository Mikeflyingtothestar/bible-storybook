-- Church communities extend the family tables. Home families stay capped at 6.
-- Group features are created only by someone whose entitlement source is 'church'.
-- Invited members can take part without each buying a plan.

alter table public.families
  add column if not exists kind text not null default 'home' check (kind in ('home', 'community')),
  add column if not exists description text not null default '' check (char_length(description) <= 500),
  add column if not exists cover_key text not null default 'sunrise' check (cover_key in ('sunrise', 'water', 'leaves', 'kells', 'giotto', 'rublev', 'angelico', 'rembrandt')),
  add column if not exists member_limit smallint not null default 6 check (member_limit between 2 and 150);

alter table public.family_members
  add column if not exists group_role text not null default 'member' check (group_role in ('owner', 'admin', 'leader', 'member'));

update public.family_members set group_role = 'owner' where role = 'owner' and group_role = 'member';

create or replace function private.family_owner_join() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.family_members (family_id, user_id, role, group_role)
  values (new.id, new.owner_id, 'owner', 'owner');
  return new;
end; $$;

create or replace function private.has_church_plan() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.entitlements e
    where e.user_id = (select auth.uid())
      and e.source = 'church'
      and (e.expires_at is null or e.expires_at > now())
  );
$$;

create or replace function private.community_role(fid uuid) returns text
language sql stable security definer set search_path = '' as $$
  select m.group_role from public.family_members m
  where m.family_id = fid and m.user_id = (select auth.uid());
$$;

create or replace function public.join_family(code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); fid uuid; normalised text := upper(coalesce(code, '')); lim int;
begin
  if me is null then raise exception 'not signed in'; end if;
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
  if normalised !~ '^[A-F0-9]{8}$' then raise exception 'code not found'; end if;
  select id, member_limit into fid, lim from public.families where invite_code = normalised and kind = 'community';
  if fid is null then raise exception 'code not found'; end if;
  if (select count(*) from public.family_members where family_id = fid) >= lim then raise exception 'this church is full'; end if;
  insert into public.family_members (family_id, user_id, role, group_role)
  values (fid, me, 'member', 'member') on conflict do nothing;
  return fid;
end; $$;

revoke all on function public.join_community(text) from public, anon;
grant execute on function public.join_community(text) to authenticated;

create or replace function public.reset_community_invite(fid uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare next_code text;
begin
  if (select auth.uid()) is null then raise exception 'not signed in'; end if;
  if private.community_role(fid) not in ('owner', 'admin') then raise exception 'not allowed'; end if;
  next_code := upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 8));
  update public.families set invite_code = next_code where id = fid and kind = 'community';
  return next_code;
end; $$;
revoke all on function public.reset_community_invite(uuid) from public, anon;
grant execute on function public.reset_community_invite(uuid) to authenticated;

drop policy if exists "family create" on public.families;
create policy "family create" on public.families for insert to authenticated with check (
  owner_id = (select auth.uid())
  and not exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.is_child)
  and (kind = 'home' or (kind = 'community' and private.has_church_plan() and member_limit <= 150))
);

create policy "community leaders update" on public.families for update to authenticated
  using (private.community_role(id) in ('owner', 'admin'))
  with check (private.community_role(id) in ('owner', 'admin') and kind = 'community');

-- Prayer groups sit inside a community, or stand alone when a church plan creates them.
create table public.prayer_groups (
  id uuid primary key default gen_random_uuid(),
  community_id uuid references public.families(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  description text not null default '' check (char_length(description) <= 500),
  owner_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  invite_code text unique not null default upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 8)),
  created_at timestamptz not null default now()
);
create index prayer_groups_community_idx on public.prayer_groups (community_id, created_at desc);

create table public.prayer_group_members (
  group_id uuid not null references public.prayer_groups(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  group_role text not null default 'member' check (group_role in ('owner', 'admin', 'leader', 'member')),
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

create or replace function private.prayer_owner_join() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.prayer_group_members (group_id, user_id, group_role)
  values (new.id, new.owner_id, 'owner');
  return new;
end; $$;
create trigger prayer_groups_owner_join after insert on public.prayer_groups
  for each row execute function private.prayer_owner_join();

create or replace function private.is_prayer_member(gid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.prayer_group_members m
    where m.group_id = gid and m.user_id = (select auth.uid())
  );
$$;

create or replace function private.prayer_role(gid uuid) returns text
language sql stable security definer set search_path = '' as $$
  select m.group_role from public.prayer_group_members m
  where m.group_id = gid and m.user_id = (select auth.uid());
$$;

grant execute on function private.has_church_plan() to authenticated, anon;
grant execute on function private.community_role(uuid) to authenticated, anon;
grant execute on function private.is_prayer_member(uuid) to authenticated, anon;
grant execute on function private.prayer_role(uuid) to authenticated, anon;

create or replace function public.join_prayer_group(code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); gid uuid; normalised text := upper(coalesce(code, ''));
begin
  if me is null then raise exception 'not signed in'; end if;
  if normalised !~ '^[A-F0-9]{8}$' then raise exception 'code not found'; end if;
  select id into gid from public.prayer_groups where invite_code = normalised;
  if gid is null then raise exception 'code not found'; end if;
  insert into public.prayer_group_members (group_id, user_id, group_role)
  values (gid, me, 'member') on conflict do nothing;
  return gid;
end; $$;
revoke all on function public.join_prayer_group(text) from public, anon;
grant execute on function public.join_prayer_group(text) to authenticated;

create table public.prayer_requests (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.prayer_groups(id) on delete cascade,
  author_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  anonymous boolean not null default false,
  answered boolean not null default false,
  answered_note text not null default '' check (char_length(answered_note) <= 500),
  prayed_count integer not null default 0 check (prayed_count >= 0),
  removed_at timestamptz,
  created_at timestamptz not null default now()
);
create index prayer_requests_group_idx on public.prayer_requests (group_id, created_at desc);

create table public.prayer_request_prayers (
  request_id uuid not null references public.prayer_requests(id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (request_id, user_id)
);

create or replace function private.count_prayer() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.prayer_requests set prayed_count = prayed_count + 1 where id = new.request_id;
  return new;
end; $$;
create trigger prayer_request_prayers_count after insert on public.prayer_request_prayers
  for each row execute function private.count_prayer();

create table public.prayer_comments (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.prayer_requests(id) on delete cascade,
  author_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  removed_at timestamptz,
  created_at timestamptz not null default now()
);
create index prayer_comments_request_idx on public.prayer_comments (request_id, created_at);

create table public.content_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  target_kind text not null check (target_kind in ('request', 'comment')),
  target_id uuid not null,
  note text not null default '' check (char_length(note) <= 280),
  created_at timestamptz not null default now(),
  unique (reporter_id, target_kind, target_id)
);
create index content_reports_target_idx on public.content_reports (target_kind, target_id, created_at desc);

create table public.group_sessions (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.prayer_groups(id) on delete cascade,
  kind text not null check (kind in ('prayer', 'worship', 'reading')),
  title text not null check (char_length(title) between 1 and 80),
  starts_at timestamptz not null,
  time_zone text not null default 'Asia/Kuala_Lumpur' check (char_length(time_zone) between 1 and 64),
  recurrence text not null default 'none' check (recurrence in ('none', 'weekly')),
  meeting_url text not null default '' check (char_length(meeting_url) <= 300),
  passage_ref text not null default '' check (char_length(passage_ref) <= 40),
  guide text not null default '' check (char_length(guide) <= 800),
  remind boolean not null default true,
  created_by uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index group_sessions_group_idx on public.group_sessions (group_id, starts_at);

create table public.session_rsvps (
  session_id uuid not null references public.group_sessions(id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  status text not null check (status in ('yes', 'no', 'maybe')),
  updated_at timestamptz not null default now(),
  primary key (session_id, user_id)
);

create table public.session_presence (
  session_id uuid not null references public.group_sessions(id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  last_seen timestamptz not null default now(),
  primary key (session_id, user_id)
);
create index session_presence_seen_idx on public.session_presence (session_id, last_seen desc);

create table public.community_announcements (
  id uuid primary key default gen_random_uuid(),
  community_id uuid not null references public.families(id) on delete cascade,
  author_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);
create index community_announcements_idx on public.community_announcements (community_id, created_at desc);

alter table public.reading_plans
  add column if not exists prayer_group_id uuid references public.prayer_groups(id) on delete cascade;

alter table public.prayer_groups enable row level security;
alter table public.prayer_group_members enable row level security;
alter table public.prayer_requests enable row level security;
alter table public.prayer_request_prayers enable row level security;
alter table public.prayer_comments enable row level security;
alter table public.content_reports enable row level security;
alter table public.group_sessions enable row level security;
alter table public.session_rsvps enable row level security;
alter table public.session_presence enable row level security;
alter table public.community_announcements enable row level security;

revoke all on table public.prayer_groups from anon, authenticated;
revoke all on table public.prayer_group_members from anon, authenticated;
revoke all on table public.prayer_requests from anon, authenticated;
revoke all on table public.prayer_request_prayers from anon, authenticated;
revoke all on table public.prayer_comments from anon, authenticated;
revoke all on table public.content_reports from anon, authenticated;
revoke all on table public.group_sessions from anon, authenticated;
revoke all on table public.session_rsvps from anon, authenticated;
revoke all on table public.session_presence from anon, authenticated;
revoke all on table public.community_announcements from anon, authenticated;

grant select, insert on table public.prayer_groups to authenticated;
grant select, delete on table public.prayer_group_members to authenticated;
grant select, insert, update on table public.prayer_requests to authenticated;
grant select, insert on table public.prayer_request_prayers to authenticated;
grant select, insert, update on table public.prayer_comments to authenticated;
grant select, insert on table public.content_reports to authenticated;
grant select, insert on table public.group_sessions to authenticated;
grant select, insert, update on table public.session_rsvps to authenticated;
grant select, insert, update on table public.session_presence to authenticated;
grant select, insert, delete on table public.community_announcements to authenticated;

-- Author ids stay on the row for moderation, but ordinary members cannot select them.
revoke select (author_id) on public.prayer_requests from authenticated;
revoke select (author_id) on public.prayer_comments from authenticated;

create policy "prayer groups visible" on public.prayer_groups for select to authenticated
  using (
    private.is_prayer_member(id)
    or (community_id is not null and private.is_family_member(community_id))
  );
create policy "prayer groups create" on public.prayer_groups for insert to authenticated
  with check (
    owner_id = (select auth.uid())
    and (
      (community_id is null and private.has_church_plan())
      or (community_id is not null and private.community_role(community_id) in ('owner', 'admin', 'leader'))
    )
  );

create policy "prayer members read" on public.prayer_group_members for select to authenticated
  using (private.is_prayer_member(group_id) or user_id = (select auth.uid()));
create policy "prayer members leave" on public.prayer_group_members for delete to authenticated
  using (user_id = (select auth.uid()) and group_role <> 'owner');

create policy "requests read" on public.prayer_requests for select to authenticated
  using (removed_at is null and private.is_prayer_member(group_id));
create policy "requests create" on public.prayer_requests for insert to authenticated
  with check (author_id = (select auth.uid()) and private.is_prayer_member(group_id));
create or replace function private.guard_prayer_request() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if private.prayer_role(old.group_id) not in ('owner', 'admin', 'leader') then
    new.removed_at := old.removed_at;
    new.group_id := old.group_id;
    new.author_id := old.author_id;
    new.prayed_count := old.prayed_count;
    new.anonymous := old.anonymous;
  end if;
  return new;
end; $$;
create trigger prayer_requests_guard before update on public.prayer_requests
  for each row execute function private.guard_prayer_request();

create policy "requests author update" on public.prayer_requests for update to authenticated
  using (author_id = (select auth.uid()))
  with check (author_id = (select auth.uid()));
create policy "requests leader moderate" on public.prayer_requests for update to authenticated
  using (private.prayer_role(group_id) in ('owner', 'admin', 'leader'))
  with check (private.prayer_role(group_id) in ('owner', 'admin', 'leader'));

create policy "prayed read" on public.prayer_request_prayers for select to authenticated
  using (exists (
    select 1 from public.prayer_requests r
    where r.id = request_id and private.is_prayer_member(r.group_id)
  ));
create policy "prayed once" on public.prayer_request_prayers for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.prayer_requests r
      where r.id = request_id and r.removed_at is null and private.is_prayer_member(r.group_id)
    )
  );

create policy "comments read" on public.prayer_comments for select to authenticated
  using (
    removed_at is null
    and exists (
      select 1 from public.prayer_requests r
      where r.id = request_id and private.is_prayer_member(r.group_id)
    )
  );
create policy "comments create" on public.prayer_comments for insert to authenticated
  with check (
    author_id = (select auth.uid())
    and exists (
      select 1 from public.prayer_requests r
      where r.id = request_id and r.removed_at is null and private.is_prayer_member(r.group_id)
    )
  );
create policy "comments moderate" on public.prayer_comments for update to authenticated
  using (exists (
    select 1 from public.prayer_requests r
    where r.id = request_id and private.prayer_role(r.group_id) in ('owner', 'admin', 'leader')
  ))
  with check (exists (
    select 1 from public.prayer_requests r
    where r.id = request_id and private.prayer_role(r.group_id) in ('owner', 'admin', 'leader')
  ));

create policy "reports insert" on public.content_reports for insert to authenticated
  with check (reporter_id = (select auth.uid()));
create policy "reports own read" on public.content_reports for select to authenticated
  using (reporter_id = (select auth.uid()));

create policy "sessions read" on public.group_sessions for select to authenticated
  using (private.is_prayer_member(group_id));
create policy "sessions create" on public.group_sessions for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and private.prayer_role(group_id) in ('owner', 'admin', 'leader')
  );

create policy "rsvp own" on public.session_rsvps for all to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.group_sessions s where s.id = session_id and private.is_prayer_member(s.group_id))
  );
create policy "rsvp group read" on public.session_rsvps for select to authenticated
  using (exists (select 1 from public.group_sessions s where s.id = session_id and private.is_prayer_member(s.group_id)));

create policy "presence own" on public.session_presence for all to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.group_sessions s where s.id = session_id and private.is_prayer_member(s.group_id))
  );
create policy "presence group read" on public.session_presence for select to authenticated
  using (exists (select 1 from public.group_sessions s where s.id = session_id and private.is_prayer_member(s.group_id)));

create policy "announcements read" on public.community_announcements for select to authenticated
  using (private.is_family_member(community_id));
create policy "announcements write" on public.community_announcements for insert to authenticated
  with check (
    author_id = (select auth.uid())
    and private.community_role(community_id) in ('owner', 'admin', 'leader')
  );
create policy "announcements remove" on public.community_announcements for delete to authenticated
  using (private.community_role(community_id) in ('owner', 'admin'));

create policy "plans read group" on public.reading_plans for select to authenticated
  using (prayer_group_id is not null and private.is_prayer_member(prayer_group_id));

drop policy if exists "plans write own" on public.reading_plans;
create policy "plans write own" on public.reading_plans for insert to authenticated with check (
  owner_id = (select auth.uid())
  and not is_template
  and (family_id is null or private.is_family_member(family_id))
  and (prayer_group_id is null or private.is_prayer_member(prayer_group_id))
);

insert into public.feature_flags (key, enabled, description)
values ('google_auth', false, 'Show Continue with Google only after the Google provider is enabled in Supabase.')
on conflict (key) do nothing;

-- Waitlist may name the church plan. Still insert-only.
alter table public.plan_waitlist drop constraint if exists plan_waitlist_plan_check;
alter table public.plan_waitlist add constraint plan_waitlist_plan_check
  check (plan in ('premium-monthly', 'premium-annual', 'family', 'church'));

drop policy if exists "plan waitlist insert" on public.plan_waitlist;
create policy "plan waitlist insert" on public.plan_waitlist
  for insert to anon, authenticated
  with check (
    char_length(email) between 6 and 120
    and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    and plan in ('premium-monthly', 'premium-annual', 'family', 'church')
  );
