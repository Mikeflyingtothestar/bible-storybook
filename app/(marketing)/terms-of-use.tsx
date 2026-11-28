import { Column, Screen, Txt } from '@/src/components/ui'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function TermsOfUsePage() {
  const { colors } = useAppTheme()
  usePageMeta('Terms of use | Bible Storybook', 'Rules for using Bible Storybook, including the companion and group spaces.')
  return (
    <Screen testID="terms-of-use">
      <Column width={720} style={{ paddingTop: 28, gap: 12 }}>
        <Txt color={colors.muted}>Draft — under review. Last updated 29 November 2026. This is not a final policy.</Txt>
        <Txt size={36} weight={700} serif>Terms of use</Txt>
        <Txt>Bible Storybook is for quiet spiritual and wellbeing practice. Do not harass, post someone else’s private information, scrape the service, or treat the companion as professional advice.</Txt>
        <Txt>The companion is not a doctor, therapist, pastor, or emergency service. If you may be in danger, call your local emergency number. findahelpline.com lists helplines. In Malaysia, Befrienders Kuala Lumpur is at befrienders.org.my.</Txt>
        <Txt>Posts in a group are visible to that group and its admins, not to the open web. Prayer requests should not become gossip. The app does not process donations.</Txt>
        <Txt>You can report a post from the app or by writing to mike@starfetchx.com. StarfetchX, Penang, Malaysia.</Txt>
        <SiteFooter />
      </Column>
    </Screen>
  )
}
