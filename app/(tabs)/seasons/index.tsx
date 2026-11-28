import { Link } from 'expo-router'

import { AppBar, Button, Card, Column, Screen, Txt } from '@/src/components/ui'
import { calendarDay, seasonWindow, type SeasonId } from '@/src/seasons/calendar'
import { useAppTheme } from '@/src/theme/ThemeProvider'

const IDS: SeasonId[] = ['advent-2026', 'christmas-2026', 'lent-2027']

export default function SeasonsScreen() {
  const { colors } = useAppTheme()
  const today = calendarDay()
  return (
    <Screen testID="seasons">
      <AppBar title="Seasons" />
      <Column style={{ gap: 16 }}>
        <Txt size={32} weight={700} serif>Walk the year together</Txt>
        <Txt color={colors.muted}>
          A short reading and a prayer. The count of people who prayed is anonymous. A church never sees who took part.
        </Txt>
        {IDS.map((id) => {
          const season = seasonWindow(id)
          const open = today >= season.start && today <= season.end
          return (
            <Card key={id}>
              <Txt weight={700}>{season.title}{open ? ' · open now' : ''}</Txt>
              <Txt color={colors.muted}>{season.blurb}</Txt>
              <Txt color={colors.muted}>{season.start} to {season.end}</Txt>
              <Link href={`/seasons/${id}`} asChild>
                <Button label={open ? `Open ${season.title}` : `Preview ${season.title}`} />
              </Link>
            </Card>
          )
        })}
      </Column>
    </Screen>
  )
}
