import { Column, Screen, Txt } from '@/src/components/ui'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'
import { useAppTheme } from '@/src/theme/ThemeProvider'

const ITEMS = [
  ['Is the Bible free?', 'Yes. The World English Bible and the King James Version are public domain and are not behind a paywall.'],
  ['Are you charging yet?', 'No. Plan names and prices are shown so you can see the shape. Buttons join a waitlist or open the contact page. There is no checkout.'],
  ['What does the companion store?', 'For a signed-in person it stores how many questions were asked today, not the wording. A guest count stays on the device. It is not a counsellor.'],
  ['Where is the data?', 'Account data is in a Supabase project in Singapore. Mood check-ins stay on this device in the current version.'],
  ['What about churches?', 'Fellowship is the highest plan and is contact-only until a price is agreed. Other people see a preview.'],
]

export default function FaqPage() {
  const { colors } = useAppTheme()
  usePageMeta('FAQ | Bible Storybook', 'Answers about the free Bible, plans that are not charging yet, and what the app stores.')
  return (
    <Screen testID="faq">
      <Column width={760} style={{ paddingTop: 28, gap: 16 }}>
        <Txt size={40} weight={700} serif>Questions</Txt>
        {ITEMS.map(([q, a]) => (
          <Column key={q} width={760} style={{ gap: 6 }}>
            <Txt weight={700}>{q}</Txt>
            <Txt color={colors.muted}>{a}</Txt>
          </Column>
        ))}
        <SiteFooter />
      </Column>
    </Screen>
  )
}
