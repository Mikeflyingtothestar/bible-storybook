import { useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { View } from 'react-native'

import { AppBar, Button, Card, Column, Screen, Txt } from '@/src/components/ui'
import { loadSeasonCount, readLocalMark, recordSeasonPrayer } from '@/src/seasons/mark'
import { calendarDay, previewReading, seasonWindow, type SeasonId } from '@/src/seasons/calendar'
import { useAppTheme } from '@/src/theme/ThemeProvider'

const KNOWN: SeasonId[] = ['advent-2026', 'christmas-2026', 'lent-2027']

function asSeason(value: string | string[] | undefined): SeasonId {
  const id = Array.isArray(value) ? value[0] : value
  if (id && KNOWN.includes(id as SeasonId)) return id as SeasonId
  return 'advent-2026'
}

export default function SeasonDayScreen() {
  const { colors } = useAppTheme()
  const params = useLocalSearchParams<{ season: string }>()
  const id = asSeason(params.season)
  const season = seasonWindow(id)
  const today = calendarDay()
  const reading = previewReading(id, today)
  const open = today >= season.start && today <= season.end
  const [prayed, setPrayed] = useState(() => readLocalMark(reading.season, reading.date))
  const [count, setCount] = useState<number | null>(null)
  const [note, setNote] = useState<string | null>(null)

  async function pray() {
    setPrayed(true)
    const next = await recordSeasonPrayer(reading.season, reading.date)
    setCount(next)
    setNote(next === null ? 'Kept on this device. Sign in to be counted, still without your name.' : null)
  }

  return (
    <Screen testID="season-day">
      <AppBar title={season.title} />
      <Column style={{ gap: 16 }}>
        <Txt size={32} weight={700} serif>{season.title}</Txt>
        <Txt color={colors.muted}>
          {open ? `Today is ${reading.week}, day ${reading.dayNumber}.` : `${season.title} runs ${season.start} to ${season.end}. This is the first reading.`}
        </Txt>
        <Card>
          <View testID="season-reference"><Txt weight={700}>{reading.reference}</Txt></View>
          <View testID="season-verse"><Txt serif size={22}>{reading.text}</Txt></View>
          <Txt color={colors.muted}>World English Bible, public domain.</Txt>
          <Txt>{reading.prayer}</Txt>
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            <Button label={prayed ? 'Prayed' : 'I prayed'} testID="season-pray" onPress={() => void pray()} />
            <Button label="See the count" variant="quiet" onPress={() => void loadSeasonCount(reading.season, reading.date).then(setCount)} />
          </View>
          {count !== null ? <View testID="season-count"><Txt>{count === 1 ? '1 person prayed this reading.' : `${count} people prayed this reading.`}</Txt></View> : null}
          {note ? <Txt color={colors.muted}>{note}</Txt> : null}
        </Card>
        <Txt color={colors.muted}>
          Assigning this season to a whole church comes with the Church plan. Leaders will see only a count, and only for the church, never a list of names.
        </Txt>
      </Column>
    </Screen>
  )
}
