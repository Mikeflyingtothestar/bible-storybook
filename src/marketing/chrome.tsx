import { Link, type Href } from 'expo-router'
import { Pressable, View } from 'react-native'

import { ThemeSwitcher, Txt } from '@/src/components/ui'
import { useAppTheme } from '@/src/theme/ThemeProvider'

const HEADER: { href: Href; label: string }[] = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/churches', label: 'For Churches' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
]

export function SiteHeader() {
  const { colors } = useAppTheme()
  return (
    <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.surface }}>
      <View style={{ width: '100%', maxWidth: 1100, alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 12, gap: 12 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, justifyContent: 'space-between' }}>
          <Link href="/" asChild>
            <Pressable accessibilityRole="link" accessibilityLabel="Bible Storybook home" style={{ minHeight: 44, justifyContent: 'center' }}>
              <Txt weight={700} serif size={20}>Bible Storybook</Txt>
            </Pressable>
          </Link>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            <Link href="/sign-in" asChild>
              <Pressable accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 }}>
                <Txt weight={700} color={colors.accent}>Sign in</Txt>
              </Pressable>
            </Link>
            <Link href="/home" asChild>
              <Pressable accessibilityRole="link" accessibilityLabel="Open the app" testID="open-app" style={{ minHeight: 44, paddingHorizontal: 16, borderRadius: 999, backgroundColor: colors.accent, justifyContent: 'center' }}>
                <Txt weight={700} color={colors.onAccent}>Open the app</Txt>
              </Pressable>
            </Link>
          </View>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {HEADER.map((item) => (
            <Link key={item.label} href={item.href} asChild>
              <Pressable accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 }}>
                <Txt weight={700}>{item.label}</Txt>
              </Pressable>
            </Link>
          ))}
        </View>
        <ThemeSwitcher />
      </View>
    </View>
  )
}

const FOOTER: { title: string; links: { href: Href; label: string }[] }[] = [
  { title: 'Product', links: [{ href: '/features', label: 'Features' }, { href: '/pricing', label: 'Pricing' }, { href: '/download', label: 'Download' }, { href: '/home', label: 'Open the app' }] },
  { title: 'Churches', links: [{ href: '/churches', label: 'For churches' }, { href: '/contact', label: 'Contact a founding church' }] },
  { title: 'Learn', links: [{ href: '/blog', label: 'Blog' }, { href: '/faq', label: 'FAQ' }, { href: '/help', label: 'Help' }] },
  { title: 'Company', links: [{ href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }, { href: '/credits', label: 'Credits' }] },
  { title: 'Legal', links: [{ href: '/privacy', label: 'Privacy' }, { href: '/terms', label: 'Terms' }, { href: '/terms-of-use', label: 'Terms of use' }, { href: '/cookies', label: 'Cookies' }] },
]

export function SiteFooter() {
  const { colors } = useAppTheme()
  return (
    <View style={{ borderTopWidth: 1, borderTopColor: colors.border, marginTop: 28 }}>
      <View style={{ width: '100%', maxWidth: 1100, alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 28, gap: 18 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 24 }}>
          {FOOTER.map((column) => (
            <View key={column.title} style={{ minWidth: 140, gap: 6 }}>
              <Txt weight={700}>{column.title}</Txt>
              {column.links.map((link) => (
                <Link key={column.title + link.label} href={link.href} asChild>
                  <Pressable accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center' }}>
                    <Txt color={colors.accent}>{link.label}</Txt>
                  </Pressable>
                </Link>
              ))}
            </View>
          ))}
        </View>
        <Txt color={colors.muted}>StarfetchX · Penang, Malaysia. Plans are display-only. Nothing is charged yet.</Txt>
      </View>
    </View>
  )
}
