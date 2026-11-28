import { Link } from 'expo-router'
import { Pressable } from 'react-native'

import { Column, Screen, Txt } from '@/src/components/ui'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function PrivacyPage() {
  const { colors } = useAppTheme()
  return (
    <Screen>
      <Column width={720} style={{ paddingTop: 32, gap: 14 }}>
        <Link href="/" asChild>
          <Pressable accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <Txt weight={700} color={colors.accent}>
              Back
            </Txt>
          </Pressable>
        </Link>
        <Txt color={colors.muted}>Draft — under review. Last updated 29 November 2026. Not legal advice.</Txt>
        <Txt size={36} weight={700} serif>
          Privacy
        </Txt>
        <Txt>
          StarfetchX, in Penang, Malaysia, operates Bible Storybook. Account data is stored in Supabase in Singapore. We do not sell personal data and we show no ads. Prayers, journal text, and mood can reveal religion or wellbeing. We treat them as sensitive and use them only to run the features you choose.
        </Txt>
        <Txt>
          Bible Storybook keeps an account, reading sessions, bookmarks, highlights, notes, and family membership in Supabase. Row-level security limits each signed-in person to their own rows. Friends and family see a streak or activity only when you choose that audience.
        </Txt>
        <Txt>
          A journal line and a gratitude note are saved to your account only after you sign in and press save. Until then they stay in the browser tab. Mood, the days you opened, and a guest’s companion count stay on this device. They are not uploaded with the waitlist.
        </Txt>
        <Txt>
          The pricing waitlist stores the email you type and the plan name (monthly, annual, or family). That table accepts new rows and does not let the app read them back. The address is for one note when a plan opens. It is not sold, and it is not a mailing list.
        </Txt>
        <Txt>
          A signed-in companion stores how many questions you asked today, so the five-a-day limit holds if you switch devices. The wording of the question is not saved. Guest questions are counted only on this device.
        </Txt>
        <Txt>
          We do not sell personal information. There are no ads. A family profile, when that plan is in use, is created by a parent. The current build does not give a child an email address, a friends list, or a place to message. Mood check-ins stay on this device. A signed-in companion stores a daily count, not the question. Contact messages are saved so we can reply, and the app cannot read them back.
        </Txt>
        <Txt>
          You can download a copy of your reading data from Settings, and you can ask to delete the account. Deletion runs through the delete-account function once it is deployed; until then the button explains that the request could not be completed.
        </Txt>
        <Txt color={colors.muted}>
          The World English Bible and the King James Version in this app are public domain, from eBible.org. Details are on the credits page.
        </Txt>
        <Link href="/credits" asChild>
          <Pressable accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center' }}>
            <Txt weight={700} color={colors.accent}>Credits</Txt>
          </Pressable>
        </Link>
      </Column>
    </Screen>
  )
}
