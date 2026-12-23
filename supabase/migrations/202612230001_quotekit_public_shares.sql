-- QuoteKit v0.13.0: public share links
create table if not exists public.quotekit_public_shares (
  token text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  quote_id text not null,
  quote_data jsonb not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '30 days'),
  revoked_at timestamptz
);

create index if not exists quotekit_public_shares_user_quote_idx
  on public.quotekit_public_shares(user_id, quote_id);

alter table public.quotekit_public_shares enable row level security;

-- Access is intentionally only through the Edge Function using service_role.
-- No direct anon/authenticated table policies are created.
revoke all on public.quotekit_public_shares from anon, authenticated;
grant all on public.quotekit_public_shares to service_role;
