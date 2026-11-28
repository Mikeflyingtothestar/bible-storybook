import { useLocalSearchParams } from 'expo-router'
import { useEffect } from 'react'

import { Column, Screen, Txt } from '@/src/components/ui'
import { postBySlug } from '@/src/blog/catalog'
import { SiteFooter } from '@/src/marketing/chrome'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function BlogPostPage() {
  const { colors } = useAppTheme()
  const params = useLocalSearchParams<{ slug: string }>()
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug
  const post = postBySlug(slug ?? '')
  useEffect(() => {
    if (typeof document === 'undefined' || !post) return
    document.title = `${post.title} | Bible Storybook`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', post.description)
    const existing = document.getElementById('blog-jsonld')
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      datePublished: post.date,
      description: post.description,
      author: { '@type': 'Organization', name: 'StarfetchX' },
    }
    const script = existing ?? document.createElement('script')
    script.id = 'blog-jsonld'
    script.setAttribute('type', 'application/ld+json')
    script.textContent = JSON.stringify(data)
    if (!existing) document.head.appendChild(script)
  }, [post])
  if (!post) {
    return (
      <Screen>
        <Column width={720} style={{ paddingTop: 28 }}>
          <Txt size={32} weight={700} serif>That essay is not on the shelf.</Txt>
        </Column>
      </Screen>
    )
  }
  return (
    <Screen testID="blog-post">
      <Column width={720} style={{ paddingTop: 28, gap: 14 }}>
        <Txt color={colors.muted}>{post.date} · {post.readingTime} · {post.category}</Txt>
        <Txt size={36} weight={700} serif>{post.title}</Txt>
        {post.paragraphs.map((paragraph) => <Txt key={paragraph.slice(0, 40)}>{paragraph}</Txt>)}
        <Txt color={colors.muted}>Scripture quotations are from the King James Version, which is in the public domain. This essay is for spiritual encouragement and is not medical, legal, or crisis advice.</Txt>
        <SiteFooter />
      </Column>
    </Screen>
  )
}
