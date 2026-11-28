import { useState } from 'react'

import { AppBar, Button, Card, Column, Screen, Txt } from '@/src/components/ui'
import { canAdmin } from '@/src/church/rules'
import { SAMPLE_COMMUNITY, SAMPLE_STATS } from '@/src/church/sample'
import { canWriteChurch } from '@/src/church/access'
import { useChurchGate } from '@/src/church/useChurchGate'
import { useAppTheme } from '@/src/theme/ThemeProvider'

export default function HarbourAdmin() {
  const { colors } = useAppTheme()
  const { mode } = useChurchGate()
  const [code, setCode] = useState(SAMPLE_COMMUNITY.invite)
  const [note, setNote] = useState<string | null>(null)
  const admin = canAdmin('owner')
  return (
    <Screen testID="church-admin">
      <AppBar title="Admin" backHref="/community/harbour" />
      <Column width={720} style={{ gap: 14 }}>
        <Txt size={32} weight={700} serif>{SAMPLE_COMMUNITY.name}</Txt>
        <Txt color={colors.muted}>Counts only. Personal journals stay private.</Txt>
        <Card>
          <Txt weight={700}>{SAMPLE_STATS.activeMembers} active people</Txt>
          <Txt>{SAMPLE_STATS.sessionsHeld} sessions held</Txt>
          <Txt>{SAMPLE_STATS.prayersPrayed} prayers marked</Txt>
        </Card>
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
          <Txt weight={700}>Invite code {code}</Txt>
          {admin ? (
            <Button
              label="Reset invite code"
              onPress={() => {
                if (!canWriteChurch(mode)) {
                  setNote('Preview cannot reset a live code.')
                  return
                }
                setCode('NEWCODE1')
              }}
            />
          ) : null}
          {note ? <Txt>{note}</Txt> : null}
        </Card>
      </Column>
    </Screen>
  )
}
