import { Link } from 'expo-router'

import { Button, Column, Screen, Txt } from '@/src/components/ui'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function DownloadPage() {
  const { colors } = useAppTheme()
  usePageMeta('Open Bible Storybook', 'Use Bible Storybook in the browser. App stores are not open yet.')
  return (
    <Screen testID="download">
      <Column width={720} style={{ paddingTop: 28, gap: 14 }}>
        <Txt size={40} weight={700} serif>Open it in the browser</Txt>
        <Txt color={colors.muted}>There is no App Store or Google Play build yet. The web app is the way in. You can add it to your home screen from the browser when you want a icon.</Txt>
        <Link href="/home" asChild><Button label="Open the app" /></Link>
        <SiteFooter />
      </Column>
    </Screen>
  )
}
