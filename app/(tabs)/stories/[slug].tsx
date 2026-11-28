import { Link, useLocalSearchParams } from 'expo-router'
import { View } from 'react-native'

import { AppBar, Button, Column, Screen, Txt } from '@/src/components/ui'
import { speakText } from '@/src/voice/speak'
import { useEntitlement } from '@/src/entitlement/useEntitlement'
import { STORIES } from '@/src/stories/catalog'
import { familyNight } from '@/src/stories/familyNight'
import { useAppTheme } from '@/src/theme/ThemeProvider'

function FamilyNightCard({ title, scenes }: { title: string; scenes: { caption: string }[] }) {
  const { colors } = useAppTheme()
  const night = familyNight({ title, scenes })
  return (
    <View testID="family-night" style={{ gap: 8, padding: 16, borderRadius: 16, backgroundColor: colors.surface }}>
      <Txt weight={700}>Family night</Txt>
      {night.questions.map((question) => (
        <Txt key={question}>{question}</Txt>
      ))}
      <Txt weight={700}>Prayer</Txt>
      <Txt>{night.prayer}</Txt>
      <Txt weight={700}>Something to do</Txt>
      <Txt>{night.activity}</Txt>
    </View>
  )
}

export default function StoryDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>()
  const story = STORIES.find((item) => item.slug === slug)
  const { colors } = useAppTheme()
  const { mediaGate } = useEntitlement()
  if (!story) {
    return (
      <Screen>
        <AppBar title="Stories" backHref="/stories" />
        <Column>
          <Txt>That story is not in this collection.</Txt>
        </Column>
      </Screen>
    )
  }
  const video = mediaGate('video_mode', 'premium')
  return (
    <Screen>
      <AppBar title={story.title} backHref="/stories" />
      <Column width={720} style={{ gap: 14 }}>
        <Txt color={colors.muted}>{story.summary}</Txt>
        <FamilyNightCard title={story.title} scenes={story.scenes} />
        <Button label="Listen to the story" onPress={() => speakText(story.scenes.map((scene) => scene.narration).join(' '))} />
        <Txt color={colors.muted}>
          Listen first. {video === 'flag-off' ? 'Pictures and video are part of Premium.' : video === 'upgrade' ? 'Video is a Premium feature.' : 'Video is included for you.'}
        </Txt>
        {video === 'upgrade' ? (
          <Link href="/paywall">
            <Txt weight={700} color={colors.accent}>
              See plans
            </Txt>
          </Link>
        ) : null}
        {story.scenes.map((scene, index) => (
          <View key={scene.verseRef + index} style={{ gap: 6, padding: 16, borderRadius: 16, backgroundColor: colors.surface }}>
            <View style={{ height: 120, borderRadius: 12, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
              <Txt color={colors.muted}>Listen</Txt>
            </View>
            <Txt weight={800}>{scene.caption}</Txt>
            <Txt serif>{scene.narration}</Txt>
            <Txt size={13} color={colors.muted}>
              {scene.verseRef}
            </Txt>
          </View>
        ))}
      </Column>
    </Screen>
  )
}
