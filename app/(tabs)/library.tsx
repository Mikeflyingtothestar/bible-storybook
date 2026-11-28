import { Link } from 'expo-router'
import { Pressable, View } from 'react-native'

import { bookByOsis } from '@/src/bible/catalog'
import { AppBar, Card, Column, Screen, Txt } from '@/src/components/ui'
import { usePrefs } from '@/src/preferences/store'
import { useAppTheme } from '@/src/theme/ThemeProvider'

function placeLabel(book: string, chapter: number): string {
  return `${bookByOsis(book)?.name ?? book}, chapter ${chapter}`
}

export default function LibraryScreen() {
  const { colors } = useAppTheme()
  const last = usePrefs((state) => state.lastPosition)
  const recent = usePrefs((state) => state.recentChapters)
  const liked = usePrefs((state) => state.likedVerse)
  return (
    <Screen testID="library">
      <AppBar title="Library" />
      <Column width={720} style={{ gap: 16 }}>
        <Txt size={34} weight={700} serif>
          Your shelves
        </Txt>
        <Card>
          <Txt weight={700}>Continue</Txt>
          {last ? (
            <Link href={`/bible/${last.book}/${last.chapter}`} asChild>
              <Pressable accessibilityRole="link" accessibilityLabel={`Continue ${placeLabel(last.book, last.chapter)}`} testID="library-continue" style={{ minHeight: 44, justifyContent: 'center' }}>
                <Txt weight={700} color={colors.accent}>{placeLabel(last.book, last.chapter)}</Txt>
              </Pressable>
            </Link>
          ) : (
            <Txt color={colors.muted}>Open a chapter and it will wait here.</Txt>
          )}
        </Card>
        <Card>
          <Txt weight={700}>Recents</Txt>
          {recent.length === 0 ? <Txt color={colors.muted}>Chapters you open show up here, newest first.</Txt> : null}
          {recent.map((item) => (
            <Link key={`${item.version}:${item.book}:${item.chapter}`} href={`/bible/${item.book}/${item.chapter}`} asChild>
              <Pressable accessibilityRole="link" accessibilityLabel={`${item.version}, ${placeLabel(item.book, item.chapter)}`} style={{ minHeight: 44, justifyContent: 'center' }}>
                <Txt weight={700} color={colors.accent}>{item.version} · {placeLabel(item.book, item.chapter)}</Txt>
              </Pressable>
            </Link>
          ))}
        </Card>
        <Card>
          <Txt weight={700}>Favourites</Txt>
          {liked ? <Txt color={colors.muted}>A verse you liked on Today: {liked}</Txt> : <Txt color={colors.muted}>A verse you like on Today is kept on this device.</Txt>}
          <Link href="/me/bookmarks" asChild>
            <Pressable accessibilityRole="link" accessibilityLabel="Open bookmarks" style={{ minHeight: 44, justifyContent: 'center' }}>
              <Txt weight={700} color={colors.accent}>Bookmarks</Txt>
            </Pressable>
          </Link>
        </Card>
        <Card>
          <Txt weight={700}>Downloads</Txt>
          <Txt color={colors.muted}>Nothing is saved for offline yet. A chapter stays available while this browser tab is open.</Txt>
        </Card>
        <View>
          <Link href="/stories" asChild>
            <Pressable accessibilityRole="link" accessibilityLabel="Stories" style={{ minHeight: 44, justifyContent: 'center' }}>
              <Txt weight={700} color={colors.accent}>Stories</Txt>
            </Pressable>
          </Link>
        </View>
      </Column>
    </Screen>
  )
}
