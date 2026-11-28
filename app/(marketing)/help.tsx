import { Link } from 'expo-router'

import { Column, Screen, Txt } from '@/src/components/ui'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'

export default function HelpPage() {
  usePageMeta('Help | Bible Storybook', 'How to open the app, sign in, and reach StarfetchX.')
  return (
    <Screen testID="help">
      <Column width={720} style={{ paddingTop: 28, gap: 12 }}>
        <Txt size={40} weight={700} serif>Help</Txt>
        <Txt>Open the app in the browser, sign in with email and a password, and pick up the daily verse from Today. To download or delete an account, use Settings after you sign in.</Txt>
        <Txt>For a church enquiry or a privacy request, use the contact page. Email mike@starfetchx.com.</Txt>
        <Link href="/faq"><Txt weight={700}>FAQ</Txt></Link>
        <Link href="/contact"><Txt weight={700}>Contact</Txt></Link>
        <SiteFooter />
      </Column>
    </Screen>
  )
}
