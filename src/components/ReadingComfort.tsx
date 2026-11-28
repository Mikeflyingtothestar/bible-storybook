import { Pressable, View } from 'react-native'

import { usePrefs } from '../preferences/store'
import { useAppTheme } from '../theme/ThemeProvider'
import { Txt } from './ui'

export function ReadingComfort() {
  const { colors } = useAppTheme()
  const lineSpacing = usePrefs((state) => state.lineSpacing)
  const dyslexiaFont = usePrefs((state) => state.dyslexiaFont)
  const reduceMotion = usePrefs((state) => state.reduceMotion)
  const setLineSpacing = usePrefs((state) => state.setLineSpacing)
  const setDyslexiaFont = usePrefs((state) => state.setDyslexiaFont)
  const setReduceMotion = usePrefs((state) => state.setReduceMotion)
  const open = lineSpacing === 'open'
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Pressable accessibilityRole="button" accessibilityLabel={open ? 'Use regular line spacing' : 'Use open line spacing'} testID="line-spacing" onPress={() => setLineSpacing(open ? 'regular' : 'open')} style={{ minHeight: 44, paddingHorizontal: 12, borderRadius: 999, justifyContent: 'center', backgroundColor: open ? colors.accent : colors.surface }}>
        <Txt weight={700} color={open ? colors.onAccent : colors.text}>{open ? 'Open lines' : 'Line spacing'}</Txt>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={dyslexiaFont ? 'Use the usual letters' : 'Use easier letters'} testID="dyslexia-font" onPress={() => setDyslexiaFont(!dyslexiaFont)} style={{ minHeight: 44, paddingHorizontal: 12, borderRadius: 999, justifyContent: 'center', backgroundColor: dyslexiaFont ? colors.accent : colors.surface }}>
        <Txt weight={700} color={dyslexiaFont ? colors.onAccent : colors.text}>Easier letters</Txt>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={reduceMotion ? 'Allow motion' : 'Reduce motion'} testID="reduce-motion" onPress={() => setReduceMotion(!reduceMotion)} style={{ minHeight: 44, paddingHorizontal: 12, borderRadius: 999, justifyContent: 'center', backgroundColor: reduceMotion ? colors.accent : colors.surface }}>
        <Txt weight={700} color={reduceMotion ? colors.onAccent : colors.text}>Reduce motion</Txt>
      </Pressable>
    </View>
  )
}
