import { createElement } from 'react'
import { Linking, Platform, Pressable, View } from 'react-native'

import { CRISIS_RESOURCES, CRISIS_VERSE } from '@/src/companion/answer'
import { HOTLINES, hotlineLine } from '@/src/support/hotlines'
import type { CitedVerse } from '@/src/wellness/bundled'

import { Txt } from './ui'

export function CrisisCard({ verse = CRISIS_VERSE }: { verse?: CitedVerse }) {
  return (
    <View testID="crisis-card" style={{ borderRadius: 20, padding: 16, gap: 10, backgroundColor: '#1C1412', borderWidth: 2, borderColor: '#F3E0B8' }}>
      <Txt size={22} weight={700} color="#FFF7F0">You don’t have to go through this alone</Txt>
      <Txt color="#FFF7F0">Call your local emergency number.</Txt>
      <Txt size={13} weight={700} color="#F3E0B8">This is not a therapist.</Txt>
      <CrisisLink href={CRISIS_RESOURCES.findAHelpline} label="Find a helpline" />
      <CrisisLink href={CRISIS_RESOURCES.befriendersWorldwide} label="Befrienders Worldwide" />
      {HOTLINES.map((item) => (
        <Txt key={item.id} color="#FFF7F0">{hotlineLine(item)}</Txt>
      ))}
      <View style={{ borderRadius: 16, padding: 12, gap: 6, backgroundColor: '#FFF7F0' }}>
        <Txt weight={700} color="#1C1412">{verse.label}</Txt>
        <Txt serif color="#1C1412">{verse.text}</Txt>
      </View>
      <Txt weight={700} color="#FFF7F0">Talk to someone you trust.</Txt>
    </View>
  )
}

function CrisisLink({ href, label }: { href: string; label: string }) {
  const style = { display: 'flex', minHeight: 48, borderRadius: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF7F0', color: '#1C1412', fontWeight: 700, textDecoration: 'none', padding: '0 16px' }
  if (Platform.OS === 'web') {
    return createElement('a', { href, target: '_blank', rel: 'noreferrer', style }, label)
  }
  return (
    <Pressable accessibilityRole="link" accessibilityLabel={label} onPress={() => void Linking.openURL(href)} style={{ minHeight: 48, borderRadius: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF7F0', paddingHorizontal: 16 }}>
      <Txt weight={700} color="#1C1412">{label}</Txt>
    </Pressable>
  )
}
