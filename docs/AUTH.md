# Sign-in

People sign in with email and a password. A new account needs the confirmation email before a session starts. “Email me a link instead” stays as a smaller option. Continue with Google stays hidden until the `google_auth` feature flag is turned on, and only after the Google provider is enabled in Supabase.

## Redirects to register

The site callback is `https://mikeflyingtothestar.github.io/bible-storybook/auth/callback`.

The native scheme in `app.json` is `biblestorybook`, so the app callback is `biblestorybook://auth/callback`.

In the Google Cloud OAuth client:

- Authorized JavaScript origins: `https://mikeflyingtothestar.github.io` and `https://nkpnanqbiehoqgnpmlhh.supabase.co`
- Authorized redirect URI: `https://nkpnanqbiehoqgnpmlhh.supabase.co/auth/v1/callback`

Google sends the person to Supabase. Supabase then sends them to the app. In Supabase Auth → URL configuration, allow:

- `https://mikeflyingtothestar.github.io/bible-storybook/auth/callback`
- `biblestorybook://auth/callback`

Local preview, if you use it: `http://127.0.0.1:4173/bible-storybook/auth/callback`

## Turning Google on

1. Create the OAuth client and add the origins and redirect above.
2. In Supabase Auth, enable the Google provider and paste the client id and secret.
3. Set `google_auth` to true in `feature_flags`, or set `EXPO_PUBLIC_AUTH_GOOGLE=true` for a build.

Until then the button is not rendered. Email and password keep working.
