import { Link } from 'expo-router'

import { Button, Column, Screen, Txt } from '@/src/components/ui'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function AboutPage() {
  const { colors } = useAppTheme()
  usePageMeta('About us | Bible Storybook', 'Bible Storybook is a calm place for Scripture, prayer, sleep, and family stories, made by StarfetchX in Penang, Malaysia.')
  return (
    <Screen testID="about">
      <Column width={760} style={{ paddingTop: 28, gap: 14 }}>
        <Txt size={40} weight={700} serif>A quiet place for Scripture, prayer, and rest.</Txt>
        <Txt>Bible Storybook helps you start the day with a verse, end it with a prayer, and share the old stories with the people you love. Free to begin. Made with care in Penang, Malaysia.</Txt>
        <Txt weight={700}>Our mission</Txt>
        <Txt>To make Scripture feel close, calm, and easy to return to, whether you are reading alone, with your family, or with your church.</Txt>
        <Txt weight={700}>What we are building</Txt>
        <Txt>A daily rhythm, a gentler night, illustrated stories, the full public-domain Bible, a companion that does not invent verses, and shared spaces for churches.</Txt>
        <Txt weight={700}>Our story</Txt>
        <Txt>Bible Storybook is made by StarfetchX, a small independent studio in Penang, Malaysia. It began as a place for Bible stories, daily Scripture, and a calm evening, and it has grown toward families and churches.</Txt>
        <Txt>Scripture comes first. There are no ads. The streak forgives two missed days. The companion is not a pastor or a therapist. We do not sell personal data. The Bible text stays free.</Txt>
        <Txt color={colors.muted}>We do not claim numbers, awards, or endorsements.</Txt>
        <Link href="/contact" asChild><Button label="Contact us" /></Link>
        <Link href="/home" asChild><Button label="Open the app" variant="quiet" /></Link>
        <SiteFooter />
      </Column>
    </Screen>
  )
}
