# Email setup

Auth mail (confirm, magic link, reset, email change) is sent by Supabase. The one welcome note is sent by the `welcome-email` Edge Function through Resend, once, after the address is confirmed.

Nothing in this repo contains `RESEND_API_KEY`. The function returns `{ ok: true, skipped: "no-key" }` when that secret is missing, and it does not record a send, so a later visit can still deliver the note.

## 1. Resend

1. Create a Resend account.
2. For a first test, send from `Bible Storybook <onboarding@resend.dev>`. On the free tier that address can deliver only to the email address on the Resend account until a domain is verified.
3. To send to real members, verify a domain in Resend and set the function secret `WELCOME_FROM` to something like `Bible Storybook <hello@yourdomain>`.

## 2. Secrets

In the Supabase dashboard for project `nkpnanqbiehoqgnpmlhh`: Edge Functions → Secrets.

- `RESEND_API_KEY` — the Resend API key. Do not put it in the app, in GitHub, or in a migration.
- `WELCOME_FROM` — optional. Defaults to `Bible Storybook <onboarding@resend.dev>`.

`SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` are injected into the function by Supabase. Do not copy the service-role key into the client.

## 3. Confirm sign-up

Authentication → Sign In / Providers → Email:

- Enable Email.
- Turn **Confirm email** on.
- Keep a site URL of `https://mikeflyingtothestar.github.io/bible-storybook`.
- Add `https://mikeflyingtothestar.github.io/bible-storybook/auth/callback` to the redirect allow list (already used by magic links and Google).

## 4. Paste the templates

Authentication → Emails → Templates. Paste the file, and set the subject.

| Template | File | Subject |
| --- | --- | --- |
| Confirm sign up | `supabase/templates/confirmation.html` | Confirm your Bible Storybook email |
| Magic link | `supabase/templates/magic_link.html` | Your Bible Storybook sign-in link |
| Reset password | `supabase/templates/recovery.html` | Reset your Bible Storybook password |
| Change email | `supabase/templates/email_change.html` | Confirm your new Bible Storybook email |

The files are light, table-based, and use the same cream page and green button as the app. They use Supabase’s `{{ .ConfirmationURL }}`, `{{ .Email }}`, and `{{ .NewEmail }}` tags. Do not wrap those tags in extra encoding.

## 5. SMTP

Supabase’s built-in mail is fine for a few messages. For the branded auth mail to go out through Resend as well:

- Host `smtp.resend.com`
- Port `465`
- Username `resend`
- Password: the Resend API key (the same value as `RESEND_API_KEY`, typed into the dashboard, not committed)

Sender: `onboarding@resend.dev` until a domain is verified, then the verified address.

## 6. Deploy the welcome function

Apply migration `0008_welcome_email.sql` first. It creates `welcome_sent` with RLS on and no policies, so only the function’s service role can write it.

```bash
supabase functions deploy welcome-email --project-ref nkpnanqbiehoqgnpmlhh
```

The app calls it from `/auth/callback` after a normal session. A password-reset visit does not call it. A second sign-in finds the `welcome_sent` row and does not send again. If Resend rejects the message, the row is removed so the next sign-in can retry.

## 7. What the welcome says

A short hello, then three steps: daily verse, prayer, and sleep. The button opens the app. The footer says the note is sent once and that later reminders can be turned off under Me.
