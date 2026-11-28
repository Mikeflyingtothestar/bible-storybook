import { useState } from 'react'
import { Platform, Pressable, TextInput, View } from 'react-native'

import { useAuth } from '@/src/auth/AuthProvider'
import { CrisisCard } from '@/src/components/CrisisCard'
import { AppBar, Card, Column, Screen, Txt, fontSans } from '@/src/components/ui'
import { savePrayerReminder } from '@/src/data/wellness'
import { usePrefs } from '@/src/preferences/store'
import { distressDetected } from '@/src/companion/answer'
import { PRAYERS } from '@/src/prayer/catalog'
import { activePrayers, addPrayer, markAnswered, removePrayer } from '@/src/prayer/list'
import { prayerScript, RHYTHM_MINUTES, rhythmMinutes } from '@/src/prayer/rhythm'
import { InAppReminder } from '@/src/prayer/InAppReminder'
import { syncPrayerReminder } from '@/src/prayer/notify'
import { IN_APP_REMINDER_COPY, parseRemindTime, reminderChannel } from '@/src/prayer/reminders'
import { useAppTheme } from '@/src/theme/ThemeProvider'
import { speakText, stopSpeaking } from '@/src/voice/speak'

export default function PrayScreen() {
  const { colors } = useAppTheme()
  const { user } = useAuth()
  const morningTime = usePrefs((state) => state.morningTime)
  const eveningTime = usePrefs((state) => state.eveningTime)
  const morningOn = usePrefs((state) => state.morningReminder)
  const middayOn = usePrefs((state) => state.middayReminder)
  const eveningOn = usePrefs((state) => state.eveningReminder)
  const middayTime = usePrefs((state) => state.middayTime)
  const minutes = rhythmMinutes(usePrefs((state) => state.prayerMinutes))
  const setMorningTime = usePrefs((state) => state.setMorningTime)
  const setMiddayTime = usePrefs((state) => state.setMiddayTime)
  const setEveningTime = usePrefs((state) => state.setEveningTime)
  const setMorningOn = usePrefs((state) => state.setMorningReminder)
  const setMiddayOn = usePrefs((state) => state.setMiddayReminder)
  const setEveningOn = usePrefs((state) => state.setEveningReminder)
  const setMinutes = usePrefs((state) => state.setPrayerMinutes)
  const prayers = usePrefs((state) => state.prayers)
  const setPrayers = usePrefs((state) => state.setPrayers)
  const markToday = usePrefs((state) => state.markToday)
  const [draft, setDraft] = useState('')
  const [listNote, setListNote] = useState<string | null>(null)
  const [crisis, setCrisis] = useState(false)
  const morning = PRAYERS.find((prayer) => prayer.id === 'morning-light')
  const midday = PRAYERS.find((prayer) => prayer.id === 'meal-thanks')
  const night = PRAYERS.find((prayer) => prayer.id === 'evening-rest')
  const [note, setNote] = useState<string | null>(null)

  function saveTime(kind: 'morning' | 'midday' | 'evening', value: string) {
    const parsed = parseRemindTime(value)
    if (!parsed) {
      setNote('Use a 24-hour time, such as 07:30 or 21:00.')
      return
    }
    if (kind === 'morning') setMorningTime(parsed)
    else if (kind === 'midday') setMiddayTime(parsed)
    else setEveningTime(parsed)
    const enabled = kind === 'morning' ? morningOn : kind === 'midday' ? middayOn : eveningOn
    const stored = kind === 'midday' ? 'meals' : kind
    if (enabled) {
      void syncPrayerReminder(kind, true, parsed).then(async (result) => {
        setNote(result.message)
        if (result.ok && user) await savePrayerReminder(user.id, stored, true, parsed)
      })
      return
    }
    setNote(reminderChannel(Platform.OS) === 'in-app' ? 'Time saved on this device. ' + IN_APP_REMINDER_COPY : 'Time saved on this phone.')
  }

  function toggle(kind: 'morning' | 'midday' | 'evening') {
    const next = kind === 'morning' ? !morningOn : kind === 'midday' ? !middayOn : !eveningOn
    const time = kind === 'morning' ? morningTime : kind === 'midday' ? middayTime : eveningTime
    if (kind === 'morning') setMorningOn(next)
    else if (kind === 'midday') setMiddayOn(next)
    else setEveningOn(next)
    const stored = kind === 'midday' ? 'meals' : kind
    void syncPrayerReminder(kind, next, time).then(async (result) => {
      if (!result.ok) {
        if (kind === 'morning') setMorningOn(false)
        else if (kind === 'midday') setMiddayOn(false)
        else setEveningOn(false)
      }
      setNote(result.message)
      if (result.ok && user) await savePrayerReminder(user.id, stored, next, time)
    })
  }

  function keepPrayer() {
    if (distressDetected(draft)) {
      setCrisis(true)
      setListNote(null)
      return
    }
    const next = addPrayer(prayers, draft, String(Date.now()))
    setPrayers(next.items)
    setCrisis(false)
    if (next.error === 'empty') setListNote('Write a short prayer first.')
    else if (next.error === 'full') setListNote('Seven active prayers is the free list. Mark one answered to add another.')
    else {
      setDraft('')
      setListNote('Kept on this device.')
    }
  }

  function listen(title: string, body: string, verse: string) {
    const script = prayerScript(minutes, title, body, verse)
    speakText(script.text, script.rate)
    markToday(new Date().toISOString().slice(0, 10), 'prayer')
  }

  return (
    <Screen testID="pray">
      <AppBar title="Pray" />
      <Column width={720} style={{ gap: 16 }}>
        <Txt size={34} weight={700} serif>
          Morning, midday, and night
        </Txt>
        <Txt color={colors.muted}>Set your own times. Pick 1, 3, 5, or 10 minutes. Nothing is billed weekly. {reminderChannel(Platform.OS) === 'in-app' ? IN_APP_REMINDER_COPY : 'A reminder asks this phone for permission only when you turn it on.'}</Txt>
        <InAppReminder slot="morning" enabled={morningOn} time={morningTime} />
        <InAppReminder slot="midday" enabled={middayOn} time={middayTime} />
        <InAppReminder slot="evening" enabled={eveningOn} time={eveningTime} />
        <ReminderSwitch label="Morning reminder" on={morningOn} onPress={() => toggle('morning')} />
        <ReminderSwitch label="Midday reminder" on={middayOn} onPress={() => toggle('midday')} />
        <ReminderSwitch label="Evening reminder" on={eveningOn} onPress={() => toggle('evening')} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {RHYTHM_MINUTES.map((length) => (
            <Pressable key={length} accessibilityRole="button" accessibilityLabel={`${length} minutes`} onPress={() => setMinutes(length)} style={{ minHeight: 44, paddingHorizontal: 16, borderRadius: 999, justifyContent: 'center', backgroundColor: minutes === length ? colors.accent : colors.surface }}>
              <Txt weight={700} color={minutes === length ? colors.onAccent : colors.text}>{length} min</Txt>
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" accessibilityLabel="Stop prayer audio" onPress={stopSpeaking} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 }}>
            <Txt weight={700} color={colors.accent}>Stop</Txt>
          </Pressable>
        </View>
        <PrayerCard title="Morning" time={morningTime} onTime={(value) => saveTime('morning', value)} body={morning?.body ?? ''} verse={`${morning?.verse.label}. ${morning?.verse.text}`} onListen={() => listen('Morning', morning?.body ?? '', morning?.verse.text ?? '')} />
        <PrayerCard title="Midday" time={middayTime} onTime={(value) => saveTime('midday', value)} body={midday?.body ?? ''} verse={`${midday?.verse.label}. ${midday?.verse.text}`} onListen={() => listen('Midday', midday?.body ?? '', midday?.verse.text ?? '')} />
        <PrayerCard title="Night" time={eveningTime} onTime={(value) => saveTime('evening', value)} body={night?.body ?? ''} verse={`${night?.verse.label}. ${night?.verse.text}`} onListen={() => listen('Night', night?.body ?? '', night?.verse.text ?? '')} />
        {note ? <Txt>{note}</Txt> : null}
        <Card>
          <Txt size={24} weight={700} serif>My prayers</Txt>
          <Txt color={colors.muted}>Up to seven active. They stay on this device. Sharing one with a church group is part of Fellowship.</Txt>
          <TextInput accessibilityLabel="A prayer to keep" testID="prayer-draft" value={draft} onChangeText={setDraft} placeholder="A person or a need" placeholderTextColor={colors.muted} style={{ minHeight: 48, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 12, color: colors.text, fontFamily: fontSans() }} />
          <Pressable accessibilityRole="button" accessibilityLabel="Keep this prayer" testID="prayer-add" onPress={keepPrayer} style={{ minHeight: 48, borderRadius: 999, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
            <Txt weight={700} color={colors.onAccent}>Keep this prayer</Txt>
          </Pressable>
          {crisis ? <CrisisCard /> : null}
          {listNote ? <Txt>{listNote}</Txt> : null}
          {activePrayers(prayers).map((item) => (
            <View key={item.id} style={{ gap: 8 }}>
              <Txt>{item.body}</Txt>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <Pressable accessibilityRole="button" accessibilityLabel={`Mark answered: ${item.body}`} onPress={() => setPrayers(markAnswered(prayers, item.id))} style={{ minHeight: 44, justifyContent: 'center' }}>
                  <Txt weight={700} color={colors.accent}>Answered</Txt>
                </Pressable>
                <Pressable accessibilityRole="button" accessibilityLabel={`Remove prayer: ${item.body}`} onPress={() => setPrayers(removePrayer(prayers, item.id))} style={{ minHeight: 44, justifyContent: 'center' }}>
                  <Txt weight={700} color={colors.danger}>Remove</Txt>
                </Pressable>
              </View>
            </View>
          ))}
          {prayers.some((item) => item.answered) ? <Txt color={colors.muted}>{prayers.filter((item) => item.answered).length} answered, kept here.</Txt> : null}
        </Card>
      </Column>
    </Screen>
  )
}

function ReminderSwitch({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  const { colors } = useAppTheme()
  return (
    <Pressable accessibilityRole="switch" accessibilityState={{ checked: on }} accessibilityLabel={label} onPress={onPress} style={{ minHeight: 48, borderRadius: 14, paddingHorizontal: 16, justifyContent: 'center', backgroundColor: on ? colors.accent : colors.surface }}>
      <Txt weight={700} color={on ? colors.onAccent : colors.text}>{on ? `${label} on` : label}</Txt>
    </Pressable>
  )
}

function PrayerCard({ title, time, onTime, body, verse, onListen }: { title: string; time: string; onTime: (value: string) => void; body: string; verse: string; onListen: () => void }) {
  const { colors } = useAppTheme()
  const [draft, setDraft] = useState(time)
  return (
    <Card>
      <Txt size={24} weight={700} serif>{title}</Txt>
      <Txt>{body}</Txt>
      <Txt color={colors.muted}>{verse}</Txt>
      <TextInput accessibilityLabel={`${title} time`} value={draft} onChangeText={setDraft} onEndEditing={() => onTime(draft)} style={{ minHeight: 48, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 12, color: colors.text, fontFamily: fontSans() }} />
      <Pressable accessibilityRole="button" accessibilityLabel={`Listen to the ${title} prayer`} onPress={onListen} style={{ minHeight: 48, borderRadius: 999, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
        <Txt weight={700} color={colors.onAccent}>Listen</Txt>
      </Pressable>
    </Card>
  )
}
