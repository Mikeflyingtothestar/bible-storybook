import { useState } from 'react'
import { Pressable, TextInput, View } from 'react-native'

import { CrisisCard } from '@/src/components/CrisisCard'
import { AppBar, Button, Card, Column, Screen, Txt, fontSans } from '@/src/components/ui'
import { distressDetected } from '@/src/companion/answer'
import { canModerate } from '@/src/church/rules'
import { SAMPLE_COMMUNITY } from '@/src/church/sample'
import { canWriteChurch } from '@/src/church/access'
import { useChurchGate } from '@/src/church/useChurchGate'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function PrayerWall() {
  const { colors } = useAppTheme()
  const { mode } = useChurchGate()
  const group = SAMPLE_COMMUNITY.groups[0]
  const [draft, setDraft] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [crisis, setCrisis] = useState(false)
  const [extra, setExtra] = useState<string | null>(null)
  const [removed, setRemoved] = useState<string | null>(null)
  const [reported, setReported] = useState<string | null>(null)
  const [prayed, setPrayed] = useState<Record<string, number>>({})
  const leader = canModerate('leader')
  const writing = canWriteChurch(mode)

  function send() {
    if (distressDetected(draft)) {
      setCrisis(true)
      setExtra(null)
      return
    }
    setCrisis(false)
    setExtra(writing ? null : 'Preview does not post to a live wall.')
    setDraft('')
  }

  return (
    <Screen testID="prayer-wall">
      <AppBar title="Prayer wall" backHref="/community/harbour" />
      <Column width={720} style={{ gap: 14 }}>
        <Txt size={32} weight={700} serif>{group?.name}</Txt>
        <Txt color={colors.muted}>Requests stay in this circle. A name can be hidden. Leaders can remove a post. Anyone can report one.</Txt>
        {crisis ? <CrisisCard /> : null}
        <Card>
          <TextInput accessibilityLabel="Prayer request" value={draft} onChangeText={setDraft} placeholder="What should we hold with you?" placeholderTextColor={colors.muted} multiline style={{ minHeight: 88, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 12, color: colors.text, fontFamily: fontSans() }} />
          <Pressable accessibilityRole="switch" accessibilityState={{ checked: anonymous }} onPress={() => setAnonymous((value) => !value)} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Txt weight={700}>{anonymous ? 'Name hidden' : 'Show my name'}</Txt>
          </Pressable>
          <Button label="Share with the circle" onPress={send} />
          {extra ? <Txt>{extra}</Txt> : null}
        </Card>
        {group?.requests.filter((request) => request.id !== removed).map((request) => (
          <Card key={request.id}>
            <Txt weight={700}>{request.anonymous ? 'Someone in the circle' : request.author}</Txt>
            <Txt>{request.body}</Txt>
            {request.answered ? <Txt color={colors.accent}>Answered · {request.answered}</Txt> : null}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              <Pressable accessibilityRole="button" accessibilityLabel="I prayed" onPress={() => setPrayed((current) => ({ ...current, [request.id]: (current[request.id] ?? request.prayed) + 1 }))} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 }}>
                <Txt weight={700} color={colors.accent}>I prayed · {prayed[request.id] ?? request.prayed}</Txt>
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel="Report request" onPress={() => setReported(request.id)} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 }}>
                <Txt weight={700}>Report</Txt>
              </Pressable>
              {leader ? (
                <Pressable accessibilityRole="button" accessibilityLabel="Remove request" onPress={() => setRemoved(request.id)} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 }}>
                  <Txt weight={700} color={colors.danger}>Remove</Txt>
                </Pressable>
              ) : null}
            </View>
            {reported === request.id ? <Txt color={colors.muted}>Reported. A leader can see it.</Txt> : null}
            {request.comments.map((comment) => (
              <Txt key={comment.id} color={colors.muted}>{comment.author}: {comment.body}</Txt>
            ))}
          </Card>
        ))}
        <Card>
          <Txt weight={700}>Shared reading</Txt>
          {group?.plan.map((day) => (
            <Txt key={day.day}>Day {day.day} · {day.title} · {day.ref} · {day.done} of 12 finished</Txt>
          ))}
        </Card>
      </Column>
    </Screen>
  )
}
