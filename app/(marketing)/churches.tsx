import { Link } from 'expo-router'

import { NATURE } from '@/src/art/images'
import { Button, Column, Screen, Txt } from '@/src/components/ui'
import { Photo } from '@/src/components/Photo'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function ChurchesPage() {
  const { colors } = useAppTheme()
  return (
    <Screen testID="churches">
      <Column width={760} style={{ paddingTop: 28, gap: 16 }}>
        <Photo source={NATURE.sunrise} alt="Sunrise over a quiet horizon" height={220} eager />
        <Txt size={40} weight={700} serif>For churches</Txt>
        <Txt color={colors.muted}>Built for a congregation of about 100 to 150, not for a solo streak. Prayer groups, sessions, and an admin view of counts sit on the Church plan, the highest plan. Free, Monthly, Annual, and Family do not include them.</Txt>
        <Txt>Roles are owner or admin, leader, and member. Requests can be anonymous and stay in the group. A note that sounds like self-harm shows helplines instead of being posted. Journals stay private. Nothing is billed.</Txt>
        <Link href="/pricing" asChild><Button label="Join the Church waitlist" /></Link>
        <Link href="/community" asChild><Button label="Preview the space" variant="quiet" /></Link>
        <Link href="/" asChild><Button label="Back" variant="quiet" /></Link>
      </Column>
    </Screen>
  )
}
