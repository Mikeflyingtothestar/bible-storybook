import { Link } from 'expo-router'
import { useState } from 'react'
import { Pressable, TextInput } from 'react-native'

import { ART_SOURCES, NATURE } from '@/src/art/images'
import { AppBar, Button, Card, Column, Screen, Txt, fontSans } from '@/src/components/ui'
import { Photo } from '@/src/components/Photo'
import { canWriteChurch } from '@/src/church/access'
import { SAMPLE_COMMUNITY } from '@/src/church/sample'
import { useChurchGate } from '@/src/church/useChurchGate'
import { useAppTheme } from '@/src/theme/ThemeProvider'

const COVERS = { sunrise: NATURE.sunrise, water: NATURE.water, leaves: NATURE.leaves, kells: ART_SOURCES.kells }

export default function CommunityHome() {
  const { colors } = useAppTheme()
  const { mode, preview } = useChurchGate()
  const [name, setName] = useState('')
  const [note, setNote] = useState<string | null>(null)
  const writing = canWriteChurch(mode)

  if (mode === 'locked') {
    return (
      <Screen testID="community">
        <AppBar title="Community" />
        <Column width={720} style={{ gap: 16 }}>
          <Txt size={34} weight={700} serif>A shared practice</Txt>
          <Txt color={colors.muted}>Prayer groups, sessions, and a church home are the highest plan. They are not part of Free, Monthly, Annual, or Family. Nothing is billed yet.</Txt>
          <Card>
            <Txt size={22} weight={700}>Church · up to 150</Txt>
            <Txt color={colors.muted}>Join the waitlist. Plans launching soon.</Txt>
            <Link href="/pricing" asChild><Button label="See the Church plan" /></Link>
            <Link href="/churches" asChild><Button label="For churches" variant="quiet" /></Link>
            <Button label="Preview the layout" variant="quiet" testID="church-preview" onPress={preview} />
          </Card>
        </Column>
      </Screen>
    )
  }

  return (
    <Screen testID="community-home">
      <AppBar title="Community" />
      <Column width={760} style={{ gap: 16 }}>
        <Txt size={34} weight={700} serif>{mode === 'preview' ? 'Preview' : 'Your churches'}</Txt>
        <Txt color={colors.muted}>{mode === 'preview' ? 'This sample is not a live congregation, and nothing here is saved.' : 'Only people in your church can see this space.'}</Txt>
        <Card>
          <Photo source={COVERS[SAMPLE_COMMUNITY.cover]} alt="" height={140} />
          <Txt size={24} weight={700} serif>{SAMPLE_COMMUNITY.name}</Txt>
          <Txt color={colors.muted}>{SAMPLE_COMMUNITY.description}</Txt>
          <Txt>{SAMPLE_COMMUNITY.members.length} people in the preview</Txt>
          <Link href="/community/harbour" asChild><Button label="Open Harbour Light" testID="open-community" /></Link>
        </Card>
        <Card>
          <Txt weight={700}>Start a church space</Txt>
          <TextInput accessibilityLabel="Church name" value={name} onChangeText={setName} placeholder="Name" placeholderTextColor={colors.muted} style={{ minHeight: 48, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 12, color: colors.text, fontFamily: fontSans() }} />
          <Button
            label={writing ? 'Create' : 'Creating needs the Church plan'}
            onPress={() => setNote(writing ? 'Creating is ready when your account is marked church.' : 'Preview cannot create a church. Join the waitlist instead.')}
          />
          <Pressable accessibilityRole="button" onPress={() => setNote('Invite codes are eight letters. A preview code does not join a live church.')} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Txt weight={700} color={colors.accent}>Join with a code</Txt>
          </Pressable>
          {note ? <Txt>{note}</Txt> : null}
        </Card>
      </Column>
    </Screen>
  )
}
