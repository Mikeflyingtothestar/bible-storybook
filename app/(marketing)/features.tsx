import { Link } from 'expo-router'

import { Button, Column, Screen, Txt } from '@/src/components/ui'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'
import { useAppTheme } from '@/src/theme/ThemeProvider'

const POINTS = [
  'A daily verse, a short teaching, prayer, and a private journal.',
  'The full World English Bible and King James Version, with bookmarks, highlights, notes, and device read-aloud.',
  'Bedtime prayers, calming sounds, and a sleep timer.',
  'Illustrated story retellings for a family night.',
  'An AI companion that quotes Scripture and shows a crisis card. It is not a pastor or a therapist.',
  'For a church on the Fellowship plan: prayer groups, a prayer wall, sessions, shared plans, and an admin view. Other people see a preview.',
]

export default function FeaturesPage() {
  const { colors } = useAppTheme()
  usePageMeta('Features | Bible Storybook', 'Daily Scripture, prayer, sleep, stories, and church groups in one calm app.')
  return (
    <Screen testID="features">
      <Column width={760} style={{ paddingTop: 28, gap: 14 }}>
        <Txt size={40} weight={700} serif>What is in the app</Txt>
        <Txt color={colors.muted}>Free to begin. The Bible text is never behind a paywall. Plans are not charging yet.</Txt>
        {POINTS.map((point) => <Txt key={point}>{point}</Txt>)}
        <Link href="/home" asChild><Button label="Open the app" /></Link>
        <Link href="/pricing" asChild><Button label="See plans" variant="quiet" /></Link>
        <SiteFooter />
      </Column>
    </Screen>
  )
}
