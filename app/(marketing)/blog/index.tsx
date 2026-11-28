import { Link } from 'expo-router'

import { Pressable } from 'react-native'

import { Column, Screen, Txt } from '@/src/components/ui'
import { POSTS } from '@/src/blog/catalog'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function BlogIndex() {
  const { colors } = useAppTheme()
  usePageMeta('Blog | Bible Storybook', 'Essays on Advent, prayer, sleep, gratitude, and a daily habit. Scripture is quoted from the King James Version.')
  return (
    <Screen testID="blog">
      <Column width={760} style={{ paddingTop: 28, gap: 16 }}>
        <Txt size={40} weight={700} serif>Blog</Txt>
        <Txt color={colors.muted}>Ten essays. Dates are the publication dates written on each piece. Scripture quotations are from the King James Version.</Txt>
        {POSTS.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} asChild>
            <Pressable accessibilityRole="link" style={{ minHeight: 44, gap: 4 }}>
              <Txt weight={700}>{post.title}</Txt>
              <Txt color={colors.muted}>{post.date} · {post.readingTime} · {post.category}</Txt>
              <Txt>{post.description}</Txt>
            </Pressable>
          </Link>
        ))}
        <SiteFooter />
      </Column>
    </Screen>
  )
}
