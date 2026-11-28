import { Column, Screen, Txt } from '@/src/components/ui'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function CookiesPage() {
  const { colors } = useAppTheme()
  usePageMeta('Cookies | Bible Storybook', 'Bible Storybook uses local storage for sign-in and settings. There are no advertising cookies.')
  return (
    <Screen testID="cookies">
      <Column width={720} style={{ paddingTop: 28, gap: 12 }}>
        <Txt color={colors.muted}>Draft — under review. Last updated 29 November 2026.</Txt>
        <Txt size={36} weight={700} serif>Cookie policy</Txt>
        <Txt>We use local storage to keep you signed in and to remember theme, translation, and reminders. Guest counts, mood check-ins, and unsaved journal text stay on this device. A service worker can cache the app shell.</Txt>
        <Txt>There are no advertising cookies and no cross-site tracking. We do not currently run analytics. If a contact-form spam check is turned on later, it will be named here before it loads.</Txt>
        <Txt>Sign out in Settings to drop the session. Clearing site data in the browser resets this device. Account data on the server remains until you delete the account.</Txt>
        <Txt>Questions: mike@starfetchx.com. StarfetchX, Penang, Malaysia.</Txt>
        <SiteFooter />
      </Column>
    </Screen>
  )
}
