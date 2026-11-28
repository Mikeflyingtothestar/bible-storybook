import { Link } from 'expo-router'

import { Button, Column, Screen, Txt } from '@/src/components/ui'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function ChurchesPage() {
  const { colors } = useAppTheme()
  usePageMeta('For churches | Bible Storybook', 'Fellowship is the church plan: prayer groups, sessions, and shared reading for up to about 150 people. Contact us. Nothing is charged yet.')
  return (
    <Screen testID="churches">
      <Column width={760} style={{ paddingTop: 28, gap: 14 }}>
        <Txt size={40} weight={700} serif>For churches</Txt>
        <Txt color={colors.muted}>Fellowship is the highest plan. It is for a congregation of about 100 to 150 people. There is no price on this page until it is agreed. Founding churches are welcome.</Txt>
        <Txt>A church can have a shared home, prayer groups, a prayer wall with “I prayed” counts, scheduled sessions, shared reading plans, announcements, and an admin view of counts rather than private journals.</Txt>
        <Txt>People who are invited can take part. Everyone else sees a preview and the plan, not a checkout. Members are not each billed.</Txt>
        <Txt>We do not take donations in the app, and leaders do not see private journals or companion questions.</Txt>
        <Link href="/contact" asChild><Button label="Contact us" /></Link>
        <Link href="/pricing" asChild><Button label="Compare plans" variant="quiet" /></Link>
        <SiteFooter />
      </Column>
    </Screen>
  )
}
