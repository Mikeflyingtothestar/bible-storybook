import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { Platform, Pressable, ScrollView, View } from 'react-native'

import { bookFromParam, neighborChapter } from '@/src/bible/catalog'
import { cachedChapter, chapterQueryKey, loadChapter, type LoadedVerse } from '@/src/bible/load'
import { SAMPLE_LABEL } from '@/src/bible/sample'
import { ListenBar } from '@/src/components/ListenBar'
import { ReadingComfort } from '@/src/components/ReadingComfort'
import { AppBar, ThemeSwitcher, Txt } from '@/src/components/ui'
import { rememberChapter } from '@/src/library/shelves'
import { scrollBehavior, verseLetterSpacing, verseLineHeight } from '@/src/reading/comfort'
import { VerseSheet } from '@/src/components/VerseSheet'
import { usePrefs } from '@/src/preferences/store'
import { useReadingSession } from '@/src/session/useReadingSession'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function ChapterReader() {
  const params = useLocalSearchParams<{ book: string; chapter: string }>()
  const book = String(params.book ?? 'GEN').toUpperCase()
  const chapter = Number(params.chapter ?? 1)
  const router = useRouter()
  const version = usePrefs((state) => state.versionCode)
  const setVersion = usePrefs((state) => state.setVersionCode)
  const textScale = usePrefs((state) => state.textScale)
  const setTextScale = usePrefs((state) => state.setTextScale)
  const setLastPosition = usePrefs((state) => state.setLastPosition)
  const recentChapters = usePrefs((state) => state.recentChapters)
  const setRecentChapters = usePrefs((state) => state.setRecentChapters)
  const lineSpacing = usePrefs((state) => state.lineSpacing)
  const dyslexiaFont = usePrefs((state) => state.dyslexiaFont)
  const reduceMotion = usePrefs((state) => state.reduceMotion)
  const { colors } = useAppTheme()
  const info = bookFromParam(book)
  const osis = info?.osis ?? book
  const client = useQueryClient()
  const cached = cachedChapter(version, osis, chapter)
  const query = useQuery({
    queryKey: chapterQueryKey(version, osis, chapter),
    queryFn: () => loadChapter(version, osis, chapter),
    staleTime: 10 * 60_000,
    ...(cached ? { initialData: cached } : {}),
  })
  const [selected, setSelected] = useState<LoadedVerse | null>(null)
  const [activeVerse, setActiveVerse] = useState<number | null>(null)
  const [rate, setRate] = useState(1)
  const [finished, setFinished] = useState(false)
  const loaded = query.data
  const positionKey = `${version}:${book}:${chapter}`
  const [trackedPosition, setTrackedPosition] = useState(positionKey)
  if (trackedPosition !== positionKey) {
    setTrackedPosition(positionKey)
    setFinished(false)
    setActiveVerse(null)
  }

  const recentRef = useRef(recentChapters)
  recentRef.current = recentChapters
  useEffect(() => {
    if (!info) return
    setLastPosition({ version, book: info.osis, chapter })
    const nextRecent = rememberChapter(recentRef.current, { version, book: info.osis, chapter })
    if (nextRecent !== recentRef.current) setRecentChapters(nextRecent)
    const next = neighborChapter(info.osis, chapter, 1)
    if (!next) return
    void client.prefetchQuery({
      queryKey: chapterQueryKey(version, next.osis, next.chapter),
      queryFn: () => loadChapter(version, next.osis, next.chapter),
      staleTime: 10 * 60_000,
    })
  }, [version, book, chapter, info, setLastPosition, setRecentChapters, client])

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined' || !loaded) return
    const hash = window.location.hash.replace(/^#/, '')
    if (!/^\d+$/.test(hash)) return
    document.getElementById(`v${hash}`)?.scrollIntoView({ block: 'center', behavior: scrollBehavior(reduceMotion) })
  }, [loaded, reduceMotion])

  useReadingSession({ chapterId: loaded?.chapterId ?? null, mode: 'text', completed: finished, enabled: Boolean(loaded) })

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book, chapter, version])

  function go(direction: 1 | -1) {
    if (!info) return
    const next = neighborChapter(info.osis, chapter, direction)
    if (!next) return
    if (direction === 1) setFinished(true)
    router.push(`/bible/${next.osis}/${next.chapter}`)
  }

  const fontSize = Math.round(20 * textScale)
  const lineHeight = verseLineHeight(fontSize, lineSpacing)
  const letterSpacing = verseLetterSpacing(dyslexiaFont)

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <AppBar title={info ? `${info.name} ${chapter}` : 'Reader'} backHref={`/bible/${book}`} />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={{ width: '100%', maxWidth: 680, alignSelf: 'center', paddingHorizontal: 20, gap: 14 }}>
          <ThemeSwitcher />
          <ReadingComfort />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {(['WEB', 'KJV'] as const).map((code) => (
              <Pressable
                key={code}
                accessibilityRole="button"
                accessibilityLabel={code === 'WEB' ? 'World English Bible' : 'King James Version'}
                testID={`version-${code}`}
                onPress={() => setVersion(code)}
                style={{ minHeight: 44, paddingHorizontal: 14, borderRadius: 999, justifyContent: 'center', backgroundColor: version === code ? colors.accent : colors.surface }}
              >
                <Txt weight={800} color={version === code ? colors.onAccent : colors.text}>{code}</Txt>
              </Pressable>
            ))}
            <Pressable accessibilityRole="button" accessibilityLabel="Smaller text" testID="text-smaller" onPress={() => setTextScale(Math.max(0.8, Number((textScale - 0.1).toFixed(2))))} style={{ minHeight: 44, paddingHorizontal: 12, justifyContent: 'center' }}>
              <Txt weight={700} color={colors.accent}>Smaller</Txt>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Larger text" testID="text-larger" onPress={() => setTextScale(Math.min(1.8, Number((textScale + 0.1).toFixed(2))))} style={{ minHeight: 44, paddingHorizontal: 12, justifyContent: 'center' }}>
              <Txt weight={700} color={colors.accent}>Larger</Txt>
            </Pressable>
          </View>
          {query.isPending && !loaded ? <ChapterSkeleton /> : null}
          {query.isError && !loaded ? (
            <View testID="chapter-error" style={{ gap: 8 }}>
              <Txt size={28} weight={700} serif>
                This chapter didn’t load.
              </Txt>
              <Txt color={colors.muted}>Check your connection, then try again. Your place on this page is unchanged.</Txt>
              <Pressable accessibilityRole="button" accessibilityLabel="Try loading the chapter again" onPress={() => void query.refetch()} style={{ minHeight: 48, justifyContent: 'center' }}>
                <Txt weight={700} color={colors.accent}>
                  Try again
                </Txt>
              </Pressable>
            </View>
          ) : null}
          {loaded?.source === 'sample' ? (
            <View testID="sample-banner" style={{ backgroundColor: colors.surface, borderRadius: 16, padding: 12 }}>
              <Txt color={colors.muted}>You are reading a sample of the World English Bible. The rest of the library is loading soon. Included now: {SAMPLE_LABEL}.</Txt>
            </View>
          ) : null}
          {loaded?.source === 'empty' ? (
            <View testID="empty-chapter" style={{ gap: 8 }}>
              <Txt size={28} weight={700} serif>
                This chapter’s text is loading soon.
              </Txt>
              <Txt color={colors.muted}>
                {version === 'WEB'
                  ? `Try ${SAMPLE_LABEL} while the full public-domain text is prepared.`
                  : `${version} will appear here after the Bible seed is applied. The bundled sample is in the World English Bible.`}
              </Txt>
              <Link href="/bible/GEN/1">
                <Txt weight={700} color={colors.accent}>
                  Read Genesis 1
                </Txt>
              </Link>
            </View>
          ) : null}
          {loaded?.verses.map((verse) => {
            const active = activeVerse === verse.number
            return (
              <Pressable
                key={verse.number}
                nativeID={`v${verse.number}`}
                testID={`verse-${verse.number}`}
                accessibilityRole="button"
                accessibilityLabel={`Verse ${verse.number}. ${verse.text}. Open actions`}
                onPress={() => setSelected(verse)}
                style={{
                  borderRadius: 12,
                  paddingVertical: 4,
                  paddingHorizontal: 8,
                  backgroundColor: active ? colors.surface : 'transparent',
                  borderLeftWidth: active ? 3 : 0,
                  borderLeftColor: colors.accent,
                }}
              >
                <Txt serif={!dyslexiaFont} size={fontSize} style={{ lineHeight, letterSpacing }}>
                  <Txt serif={!dyslexiaFont} size={Math.max(12, Math.round(fontSize * 0.62))} weight={700} color={colors.accent} style={{ letterSpacing }}>
                    {verse.number}{' '}
                  </Txt>
                  <Txt serif={!dyslexiaFont} size={fontSize} illuminated={verse.number === 1 && !dyslexiaFont && /^[A-Za-zÀ-ÿ]/.test(verse.text)} style={{ lineHeight, letterSpacing }}>
                    {verse.text}
                  </Txt>
                </Txt>
              </Pressable>
            )
          })}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
            <Pressable accessibilityRole="button" accessibilityLabel="Previous chapter" testID="prev-chapter" onPress={() => go(-1)} style={{ minHeight: 48, justifyContent: 'center' }}>
              <Txt weight={700} color={colors.accent}>
                Previous
              </Txt>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Next chapter" testID="next-chapter" onPress={() => go(1)} style={{ minHeight: 48, justifyContent: 'center' }}>
              <Txt weight={700} color={colors.accent}>
                Next
              </Txt>
            </Pressable>
          </View>
        </View>
      </ScrollView>
      {loaded && loaded.verses.length > 0 ? (
        <ListenBar verses={loaded.verses} rate={rate} onRate={setRate} activeVerse={activeVerse} onActiveVerse={setActiveVerse} />
      ) : null}
      <VerseSheet visible={Boolean(selected)} verse={selected} onClose={() => setSelected(null)} version={version} book={book} chapter={chapter} />
    </View>
  )
}

function ChapterSkeleton() {
  const { colors } = useAppTheme()
  return (
    <View testID="chapter-skeleton" accessibilityLabel="Loading chapter" style={{ gap: 14 }}>
      {[0.92, 0.74, 0.86, 0.55].map((width, index) => (
        <View key={index} style={{ height: 18, width: `${width * 100}%`, borderRadius: 8, backgroundColor: colors.surface }} />
      ))}
    </View>
  )
}
