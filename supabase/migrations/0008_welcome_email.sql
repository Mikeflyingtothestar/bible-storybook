-- One row per user after the welcome email is accepted by Resend.
-- No policies: the welcome-email function uses the platform service role.
-- Authenticated clients cannot read or write this table.

create table public.welcome_sent (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  sent_at timestamptz not null default now()
);

alter table public.welcome_sent enable row level security;

revoke all on table public.welcome_sent from anon, authenticated;
