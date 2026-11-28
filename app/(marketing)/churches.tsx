import { Link } from 'expo-router'

import { NATURE } from '@/src/art/images'
import { Photo } from '@/src/components/Photo'
import { Button, Column, Screen, Txt } from '@/src/components/ui'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function ChurchesPage() {
  const { colors } = useAppTheme()
  usePageMeta('For churches | Bible Storybook', 'Fellowship is the highest plan: prayer groups, sessions, and shared reading for up to about 150 people. Contact us. Nothing is charged yet.')
  return (
    <Screen testID="churches">
      <Column width={760} style={{ paddingTop: 28, gap: 14 }}>
        <Photo source={NATURE.sunrise} alt="Sunrise over a quiet horizon" height={220} eager />
        <Txt size={40} weight={700} serif>For churches</Txt>
        <Txt color={colors.muted}>Fellowship is the highest plan. It is for a congregation of about 100 to 150 people. There is no price until it is agreed. Founding churches are welcome. Nothing is billed.</Txt>
        <Txt>Roles are owner or admin, leader, and member. A church can have prayer groups, a prayer wall with “I prayed” counts, scheduled sessions, shared reading plans, announcements, and an admin view of counts rather than private journals.</Txt>
        <Txt>Requests can be anonymous and stay in the group. A note that sounds like self-harm shows helplines instead of being posted. People who are invited can take part. Everyone else sees a preview.</Txt>
        <Link href="/contact" asChild><Button label="Contact us" /></Link>
        <Link href="/pricing" asChild><Button label="Compare plans" variant="quiet" /></Link>
        <Link href="/community" asChild><Button label="Preview the space" variant="quiet" /></Link>
        <SiteFooter />
      </Column>
    </Screen>
  )
}
