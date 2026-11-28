import { Link } from 'expo-router'

import { NATURE } from '@/src/art/images'
import { AppBar, Button, Card, Column, Screen, Txt } from '@/src/components/ui'
import { Photo } from '@/src/components/Photo'
import { SAMPLE_COMMUNITY } from '@/src/church/sample'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function HarbourCommunity() {
  const { colors } = useAppTheme()
  const group = SAMPLE_COMMUNITY.groups[0]
  return (
    <Screen testID="community-detail">
      <AppBar title="Church" backHref="/community" />
      <Column width={760} style={{ gap: 16 }}>
        <Photo source={NATURE.sunrise} alt="Sunrise cover" height={180} />
        <Txt size={34} weight={700} serif>{SAMPLE_COMMUNITY.name}</Txt>
        <Txt color={colors.muted}>{SAMPLE_COMMUNITY.description}</Txt>
        <Card>
          <Txt weight={700}>People</Txt>
          {SAMPLE_COMMUNITY.members.map((member) => (
            <Txt key={member.id}>{member.name} · {member.role}</Txt>
          ))}
        </Card>
        <Card>
          <Txt weight={700}>Announcement</Txt>
          <Txt>{SAMPLE_COMMUNITY.announcements[0]}</Txt>
        </Card>
        <Card>
          <Txt size={22} weight={700} serif>{group?.name}</Txt>
          <Txt color={colors.muted}>{group?.description}</Txt>
          <Link href="/community/weeknight" asChild><Button label="Prayer wall" testID="open-wall" /></Link>
          <Link href="/community/evening" asChild><Button label="Praying together" variant="quiet" /></Link>
          <Link href="/community/harbour-admin" asChild><Button label="Church admin" variant="quiet" /></Link>
        </Card>
      </Column>
    </Screen>
  )
}
