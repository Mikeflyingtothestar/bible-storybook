-- Contact form is insert-only. Nobody can read the messages from the app.
-- Family Table annual may join the same waitlist. Fellowship stays "contact us", not a charge.

alter table public.plan_waitlist drop constraint if exists plan_waitlist_plan_check;
alter table public.plan_waitlist add constraint plan_waitlist_plan_check
  check (plan in ('premium-monthly', 'premium-annual', 'family', 'family-annual', 'church'));

drop policy if exists "plan waitlist insert" on public.plan_waitlist;
create policy "plan waitlist insert" on public.plan_waitlist
  for insert to anon, authenticated
  with check (
    char_length(email) between 6 and 120
    and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    and plan in ('premium-monthly', 'premium-annual', 'family', 'family-annual', 'church')
  );

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (
    char_length(email) between 6 and 120
    and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  ),
  topic text not null check (char_length(topic) between 1 and 80),
  church text not null default '' check (char_length(church) <= 120),
  message text not null check (char_length(message) between 10 and 2000),
  visitor_key text not null default '' check (char_length(visitor_key) <= 80)
);

alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from anon, authenticated;
grant insert on table public.contact_messages to anon, authenticated;

create policy "contact insert" on public.contact_messages
  for insert to anon, authenticated
  with check (
    char_length(name) between 1 and 80
    and char_length(email) between 6 and 120
    and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    and char_length(message) between 10 and 2000
  );

create or replace function private.limit_contact_messages() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.visitor_key <> '' and (
    select count(*) from public.contact_messages
    where visitor_key = new.visitor_key and created_at > now() - interval '1 hour'
  ) >= 3 then
    raise exception 'rate limit';
  end if;
  return new;
end; $$;

create trigger contact_messages_rate before insert on public.contact_messages
  for each row execute function private.limit_contact_messages();
