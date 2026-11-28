import { useEffect, useState } from 'react'
import { Pressable, View } from 'react-native'

import { AppBar, Card, Column, Screen, Txt } from '@/src/components/ui'
import { IN_APP_REMINDER_COPY } from '@/src/prayer/reminders'
import { PRESENCE_POLL_MS, presenceIsLive } from '@/src/church/rules'
import { SAMPLE_COMMUNITY } from '@/src/church/sample'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function EveningSession() {
  const { colors } = useAppTheme()
  const session = SAMPLE_COMMUNITY.groups[0]?.sessions[0]
  const [joined, setJoined] = useState(false)
  const [rsvp, setRsvp] = useState<'yes' | 'no' | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (!joined) return
    const kick = setTimeout(() => setTick(Date.now()), 0)
    const timer = setInterval(() => setElapsed((value) => value + 1), 1000)
    const poll = setInterval(() => setTick(Date.now()), PRESENCE_POLL_MS)
    return () => {
      clearTimeout(kick)
      clearInterval(timer)
      clearInterval(poll)
    }
  }, [joined])

  const present = session?.present.filter((person) => presenceIsLive(new Date(tick - 5_000).toISOString(), tick)) ?? []
  const minutes = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const seconds = String(elapsed % 60).padStart(2, '0')

  return (
    <Screen testID="group-session">
      <AppBar title="Together" backHref="/community/harbour" />
      <Column width={720} style={{ gap: 14 }}>
        <Txt size={32} weight={700} serif>{session?.title}</Txt>
        <Txt color={colors.muted}>{session?.kind} · {session?.recurrence} · {session?.timeZone}</Txt>
        <Txt>{session?.passage}</Txt>
        <Txt>{session?.guide}</Txt>
        <Txt color={colors.muted}>{IN_APP_REMINDER_COPY}</Txt>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pressable accessibilityRole="button" accessibilityLabel="RSVP yes" onPress={() => setRsvp('yes')} style={{ minHeight: 44, paddingHorizontal: 14, borderRadius: 999, justifyContent: 'center', backgroundColor: rsvp === 'yes' ? colors.accent : colors.surface }}>
            <Txt weight={700} color={rsvp === 'yes' ? colors.onAccent : colors.text}>I’ll be there</Txt>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="RSVP no" onPress={() => setRsvp('no')} style={{ minHeight: 44, paddingHorizontal: 14, borderRadius: 999, justifyContent: 'center', backgroundColor: colors.surface }}>
            <Txt weight={700}>Not this time</Txt>
          </Pressable>
        </View>
        <Card>
          <Txt weight={700}>Praying together now</Txt>
          <Txt size={40} weight={700} serif>{joined ? `${minutes}:${seconds}` : 'Ready'}</Txt>
          <Pressable accessibilityRole="button" accessibilityLabel={joined ? 'Leave session' : 'Join session'} testID="join-session" onPress={() => { setJoined((value) => !value); setElapsed(0) }} style={{ minHeight: 48, borderRadius: 999, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
            <Txt weight={700} color={colors.onAccent}>{joined ? 'Leave' : 'Join'}</Txt>
          </Pressable>
          {present.map((person) => <Txt key={person.id}>{person.name}</Txt>)}
          {joined ? <Txt>You</Txt> : null}
          <Txt size={13} color={colors.muted}>Who is here is checked every few seconds, not held on a live socket.</Txt>
        </Card>
      </Column>
    </Screen>
  )
}
