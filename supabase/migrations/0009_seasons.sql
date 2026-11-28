-- Anonymous season counts. Members can record their own day. Nobody can list who prayed.

create table public.season_marks (
  user_id uuid not null references public.profiles(id) on delete cascade,
  season_id text not null check (season_id in ('advent-2026', 'christmas-2026', 'lent-2027')),
  day date not null,
  created_at timestamptz not null default now(),
  primary key (user_id, season_id, day)
);

alter table public.season_marks enable row level security;
revoke all on table public.season_marks from anon, authenticated;
grant select, insert on table public.season_marks to authenticated;

create policy "season marks own read" on public.season_marks
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy "season marks own insert" on public.season_marks
  for insert to authenticated
  with check (user_id = (select auth.uid()));

create or replace function public.season_prayer_count(p_season text, p_day date) returns integer
language sql stable security definer set search_path = '' as $$
  select count(*)::integer from public.season_marks
  where season_id = p_season and day = p_day;
$$;

revoke all on function public.season_prayer_count(text, date) from public;
grant execute on function public.season_prayer_count(text, date) to anon, authenticated;
