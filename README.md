# QuoteKit

A lightweight cloud quotation builder.

## v0.13.0 — secure sharing and email delivery

This release adds:
- Server-stored public quotation links with random 256-bit tokens.
- Public read-only quotation pages.
- Link revocation.
- Email delivery through Resend (requires provider setup).
- Share links expire after 30 days.

## Required Supabase setup

The frontend is hosted separately (for example, GitHub Pages). The share and email features need a Supabase Edge Function.

### 1. Create the database table

Open **Supabase Dashboard → SQL Editor**, paste and run:

```sql
-- File: supabase/migrations/202612230001_quotekit_public_shares.sql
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
revoke all on public.quotekit_public_shares from anon, authenticated;
grant all on public.quotekit_public_shares to service_role;
```

### 2. Deploy the Edge Function

Install and authenticate the Supabase CLI, link this project, then run:

```bash
supabase link --project-ref ghjolzjjakznicwofocj
supabase functions deploy quotekit-share
```

The function source is in `supabase/functions/quotekit-share/index.ts`.

### 3. Configure email secrets

Create a Resend account and verify a sender domain. Then configure these Edge Function secrets:

```bash
supabase secrets set RESEND_API_KEY=re_xxxxxxxxx
supabase secrets set RESEND_FROM_EMAIL="QuoteKit <quotes@your-verified-domain.com>"
supabase secrets set APP_BASE_URL=https://YOUR-GITHUB-PAGES-DOMAIN
supabase secrets set APP_ORIGIN=https://YOUR-GITHUB-PAGES-DOMAIN
```

Use the actual published QuoteKit URL for both URL values. Do not put the Resend API key or Supabase service-role key in frontend files or commit them to GitHub. Supabase provides the service-role key to the Edge Function environment.

Email delivery remains disabled until Resend is configured. The app will show an error instead of pretending an email was sent.

### 4. Test

1. Sign in to QuoteKit (offline mode cannot create server-backed links).
2. Save a quotation with a customer email address.
3. In Saved Quotes, choose **Copy link** and open the link in a private/incognito window.
4. Choose **Revoke link** and confirm the old link no longer opens.
5. After Resend setup, choose **Email** and verify delivery to the customer.

## Security notes

- Public links use random tokens and expire after 30 days.
- Revoked links are rejected by the Edge Function.
- The share table has RLS enabled and no direct anon/authenticated table policies. Requests go through the Edge Function.
- Only customer-facing quotation fields are copied into public share records.
- Anyone who has an active public link can view the quotation. Do not include confidential data.
