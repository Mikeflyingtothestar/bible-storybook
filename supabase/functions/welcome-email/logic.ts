/** Pure welcome-email decisions and HTML. No secrets and no network. */

export type WelcomeDecision = 'send' | 'unconfirmed' | 'already-sent' | 'no-key' | 'no-email'

export function decideWelcome(input: {
  emailConfirmed: boolean
  email: string | null
  alreadySent: boolean
  hasKey: boolean
}): WelcomeDecision {
  if (!input.email) return 'no-email'
  if (!input.emailConfirmed) return 'unconfirmed'
  if (input.alreadySent) return 'already-sent'
  if (!input.hasKey) return 'no-key'
  return 'send'
}

const APP_URL = 'https://mikeflyingtothestar.github.io/bible-storybook'

export function welcomeHtml(appUrl: string = APP_URL): string {
  return renderEmail({
    heading: 'Welcome. Take a quiet minute.',
    intro: 'Your email is confirmed. Bible Storybook is a few unhurried minutes with Scripture, prayer, and rest.',
    body: `<p style="margin:0 0 12px;">Three easy places to begin:</p>
      <p style="margin:0 0 8px;"><strong>1. Daily verse.</strong> Open Today and read the short passage.</p>
      <p style="margin:0 0 8px;"><strong>2. Prayer.</strong> Sit with one prayer. You can keep it private.</p>
      <p style="margin:0 0 0;"><strong>3. Sleep.</strong> When the day is done, open Sleep and let it wind down.</p>`,
    buttonLabel: 'Open Bible Storybook',
    buttonUrl: appUrl,
    note: 'This welcome is sent once. Reminders, if you turn them on later, can be switched off under Me. You do not need to unsubscribe from this note.',
  })
}

export function renderEmail(input: {
  heading: string
  intro: string
  body: string
  buttonLabel?: string
  buttonUrl?: string
  note: string
}): string {
  const button =
    input.buttonLabel && input.buttonUrl
      ? `<tr><td style="padding:8px 32px 8px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
            <tr><td style="border-radius:999px;background:#0E6B56;">
              <a href="${input.buttonUrl}" style="display:inline-block;padding:14px 22px;font-family:Georgia, 'Times New Roman', serif;font-size:16px;color:#FFFFFF;text-decoration:none;">${input.buttonLabel}</a>
            </td></tr>
          </table>
        </td></tr>`
      : ''
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>${input.heading}</title>
</head>
<body style="margin:0;padding:0;background:#F7F4EE;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F7F4EE;">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#FFFFFF;border-radius:16px;">
        <tr><td style="padding:32px 32px 8px;font-family:Georgia, 'Times New Roman', serif;font-size:28px;line-height:1.3;color:#1C1917;">${input.heading}</td></tr>
        <tr><td style="padding:8px 32px 16px;font-family:Georgia, 'Times New Roman', serif;font-size:16px;line-height:1.5;color:#5C564E;">${input.intro}</td></tr>
        <tr><td style="padding:0 32px 16px;font-family:Georgia, 'Times New Roman', serif;font-size:16px;line-height:1.5;color:#1C1917;">${input.body}</td></tr>
        ${button}
        <tr><td style="padding:16px 32px 32px;font-family:Georgia, 'Times New Roman', serif;font-size:13px;line-height:1.5;color:#5C564E;">${input.note}</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}
