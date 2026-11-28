import { Link } from 'expo-router'
import { Pressable } from 'react-native'

import { Column, Screen, Txt } from '@/src/components/ui'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function CreditsPage() {
  const { colors } = useAppTheme()
  return (
    <Screen testID="credits">
      <Column width={720} style={{ paddingTop: 32, gap: 14 }}>
        <Link href="/" asChild>
          <Pressable accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <Txt weight={700} color={colors.accent}>Back</Txt>
          </Pressable>
        </Link>
        <Txt size={36} weight={700} serif>Credits</Txt>
        <Txt>
          The default reading is the World English Bible, which is in the public domain. It is loaded from the official eBible.org text (eng-web), one book at a time, so the first page stays small.
        </Txt>
        <Txt>
          The second reading is the King James Version, also public domain, from the official eBible.org text (eng-kjv). In the United Kingdom the King James Version is still under the Crown’s letters patent, so it is offered there as a permitted public-domain edition from eBible.org and not as a Crown publication.
        </Txt>
        <Txt color={colors.muted}>
          World English Bible: https://ebible.org/find/details.php?id=eng-web
        </Txt>
        <Txt color={colors.muted}>
          King James Version: https://ebible.org/find/details.php?id=eng-kjv
        </Txt>
        <Txt>
          Story pages are retellings. They name a verse so you can open the chapter. They are not a substitute for the verse itself. The Berean Standard Bible, when a seeded library is present, is public domain and is not part of the two files above.
        </Txt>
        <Link href="/privacy" asChild>
          <Pressable accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center' }}>
            <Txt weight={700} color={colors.accent}>Privacy</Txt>
          </Pressable>
        </Link>
      </Column>
    </Screen>
  )
}
