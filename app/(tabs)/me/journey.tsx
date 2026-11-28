import { View } from 'react-native'

import { Dashboard } from '@/src/components/Dashboard'
import { AppBar, Column, Screen, Txt } from '@/src/components/ui'
import { monthCells } from '@/src/journal/heatmap'
import { usePrefs } from '@/src/preferences/store'
import { JOURNEY_LEVELS } from '@/src/progress/journey'
import { dayKey } from '@/src/teachings/daily'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function JourneyScreen() {
  const { colors } = useAppTheme()
  const opened = usePrefs((state) => state.openedDays)
  const month = monthCells(opened, dayKey(new Date()))
  return (
    <Screen>
      <AppBar title="Faith Journey" backHref="/me" />
      <Column width={720} style={{ gap: 12 }}>
        <Txt color={colors.muted}>Levels describe a reading habit. They never go down, and they are not a score you show anyone unless you choose to.</Txt>
        <View accessibilityLabel={`${month.label}. ${month.cells.filter((cell) => cell.opened).length} days opened.`} testID="faith-calendar" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
          {month.cells.map((cell) => (
            <View key={cell.key} accessibilityLabel={`${cell.key}${cell.opened ? ', opened' : ''}`} style={{ width: 28, height: 28, borderRadius: 6, alignItems: 'center', justifyContent: 'center', backgroundColor: cell.opened ? colors.accent : colors.surface }}>
              <Txt size={11} weight={700} color={cell.opened ? colors.onAccent : colors.muted}>{cell.day}</Txt>
            </View>
          ))}
        </View>
        <Dashboard />
        {JOURNEY_LEVELS.map((level) => (
          <Txt key={level.level}>
            {level.level}. {level.name} · {level.minPoints} · {level.meaning}
          </Txt>
        ))}
      </Column>
    </Screen>
  )
}
