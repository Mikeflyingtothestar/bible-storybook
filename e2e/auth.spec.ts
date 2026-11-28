import { expect, test, type Page, type Route } from '@playwright/test'

type Account = { email: string; password: string; confirmed: boolean }

function token(email: string) {
  const part = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url')
  return `${part({ alg: 'HS256', typ: 'JWT' })}.${part({
    sub: 'user-auth-e2e',
    email,
    role: 'authenticated',
    exp: Math.floor(Date.now() / 1000) + 60 * 60,
  })}.sig`
}

function user(email: string, confirmed: boolean) {
  return {
    id: 'user-auth-e2e',
    aud: 'authenticated',
    role: 'authenticated',
    email,
    email_confirmed_at: confirmed ? new Date().toISOString() : null,
    app_metadata: { provider: 'email', providers: ['email'] },
    user_metadata: {},
    identities: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
}

function session(email: string) {
  return {
    access_token: token(email),
    token_type: 'bearer',
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    refresh_token: 'refresh-auth-e2e',
    user: user(email, true),
  }
}

async function mockAuth(page: Page) {
  const accounts = new Map<string, Account>()
  await page.route('**/auth/v1/**', async (route: Route) => {
    const url = new URL(route.request().url())
    const path = url.pathname
    const body = route.request().postDataJSON?.() ?? {}
    const json = (payload: unknown, status = 200) =>
      route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(payload) })

    if (path.endsWith('/signup') && route.request().method() === 'POST') {
      const email = String(body.email ?? '')
      const password = String(body.password ?? '')
      if (accounts.has(email)) return json({ code: 'user_already_exists', message: 'already registered', error_code: 'user_already_exists' }, 422)
      accounts.set(email, { email, password, confirmed: false })
      return json({ user: user(email, false), session: null })
    }
    if (path.endsWith('/token') && url.searchParams.get('grant_type') === 'password') {
      const email = String(body.email ?? '')
      const account = accounts.get(email)
      if (!account || account.password !== body.password) {
        return json({ error: 'invalid_grant', error_code: 'invalid_credentials', msg: 'Invalid login credentials' }, 400)
      }
      if (!account.confirmed) return json({ error_code: 'email_not_confirmed', msg: 'Email not confirmed' }, 400)
      return json(session(email))
    }
    if (path.endsWith('/token') && url.searchParams.get('grant_type') === 'refresh_token') {
      const email = [...accounts.values()].find((item) => item.confirmed)?.email
      return email ? json(session(email)) : json({ error: 'invalid_grant' }, 400)
    }
    if (path.endsWith('/recover')) {
      return json({})
    }
    if (path.endsWith('/otp')) {
      return json({})
    }
    if (path.endsWith('/logout')) return json({})
    if (path.endsWith('/user') && route.request().method() === 'PUT') {
      const email = [...accounts.keys()][0]
      const account = email ? accounts.get(email) : undefined
      if (account && typeof body.password === 'string') account.password = body.password
      if (account) account.confirmed = true
      return json(user(account?.email ?? 'reader@example.com', true))
    }
    if (path.endsWith('/user')) {
      const email = [...accounts.values()].find((item) => item.confirmed)?.email ?? 'reader@example.com'
      return json(user(email, true))
    }
    return json({})
  })
  return accounts
}

const THEMES = ['light', 'dark', 'sepia'] as const
const WIDTHS = [390, 1280] as const

for (const theme of THEMES) {
  for (const width of WIDTHS) {
    test(`email auth on ${width}px ${theme}`, async ({ page }) => {
      test.setTimeout(90_000)
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      await page.setViewportSize({ width, height: width < 500 ? 844 : 900 })
      const accounts = await mockAuth(page)
      const email = `reader-${theme}-${width}@example.com`
      await page.goto(`/bible-storybook/sign-up?theme=${theme}`)
      await expect(page.getByRole('button', { name: 'Continue with Google' })).toHaveCount(0)
      await page.getByTestId('email').fill(email)
      await page.getByTestId('password').fill('short')
      await page.getByTestId('submit-auth').click()
      await expect(page.getByTestId('auth-message')).toContainText('at least 8')

      await page.getByTestId('password').fill('correct-horse')
      await page.getByTestId('submit-auth').click()
      await expect(page.getByText('Check your email')).toBeVisible()
      expect(accounts.get(email)?.confirmed).toBe(false)

      accounts.get(email)!.confirmed = true
      await page.goto(`/bible-storybook/sign-in?theme=${theme}`)
      await page.getByTestId('email').fill(email)
      await page.getByTestId('password').fill('wrong-password')
      await page.getByTestId('submit-auth').click()
      await expect(page.getByTestId('auth-message')).toContainText('don’t match')

      await page.getByTestId('password').fill('correct-horse')
      await page.getByTestId('submit-auth').click()
      await expect(page).toHaveURL(/\/version/)

      await page.goto('/bible-storybook/me')
      await page.getByRole('button', { name: 'Sign out' }).click()
      await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible()

      await page.goto(`/bible-storybook/sign-in?theme=${theme}`)
      await page.getByTestId('email').fill(email)
      await page.getByRole('button', { name: 'Email me a sign-in link' }).click()
      await expect(page.getByText('Check your email')).toBeVisible()

      await page.goto(`/bible-storybook/forgot-password?theme=${theme}`)
      await page.getByTestId('reset-email').fill(email)
      await page.getByRole('button', { name: 'Send reset link' }).click()
      await expect(page.getByText('a reset link is on the way')).toBeVisible()

      await page.goto(`/bible-storybook/sign-in?theme=${theme}`)
      await page.getByTestId('email').fill(email)
      await page.getByTestId('password').fill('correct-horse')
      await page.getByTestId('submit-auth').click()
      await expect(page).toHaveURL(/\/version/)
      await page.goto('/bible-storybook/auth/update-password')
      await page.getByTestId('new-password').fill('new-horse-1')
      await page.getByRole('button', { name: 'Save password' }).click()
      await expect(page).toHaveURL(/\/home/)

      await page.goto('/bible-storybook/me')
      await page.getByRole('button', { name: 'Sign out' }).click()
      await page.goto(`/bible-storybook/sign-in?theme=${theme}`)
      await page.getByTestId('email').fill(email)
      await page.getByTestId('password').fill('correct-horse')
      await page.getByTestId('submit-auth').click()
      await expect(page.getByTestId('auth-message')).toContainText('don’t match')
      await page.getByTestId('password').fill('new-horse-1')
      await page.getByTestId('submit-auth').click()
      await expect(page).toHaveURL(/\/version/)

      const unexpected = errors.filter((line) => !/favicon|Download the React DevTools/.test(line))
      expect(unexpected, unexpected.join('\n')).toEqual([])
    })
  }
}
