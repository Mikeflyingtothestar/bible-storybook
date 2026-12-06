import Feather from '@expo/vector-icons/Feather'
import { Link } from 'expo-router'
import { Linking, Platform, View } from 'react-native'

import { Button, Card, Column, Screen, Txt } from '@/src/components/ui'
import { CHURCH_PLAN, FREE_PLAN, PLANS } from '@/src/pricing/plans'
import { useAppTheme } from '@/src/theme/ThemeProvider'

type Plan = (typeof PLANS)[number]
type PaidPlan = Extract<Plan, { checkoutUrl: string }>

function isPaidPlan(plan: Plan): plan is PaidPlan {
  return plan.checkoutUrl !== null
}

export default function Paywall() {
  const { colors } = useAppTheme()
  return (
    <Screen testID="paywall">
      <Column width={1040} style={{ paddingTop: 28, gap: 18 }}>
        <Link href="/me" asChild>
          <Button label="Back" variant="quiet" />
        </Link>
        <Txt size={40} weight={700} serif>Plans</Txt>
        <Txt color={colors.muted}>Scripture stays free. Still Waters and Family Table open in Stripe. Monthly or annual, cancel anytime. No weekly billing, and no trial that turns into a charge.</Txt>
        <Card>
          <Txt size={22} weight={700}>{FREE_PLAN.name}</Txt>
          <Txt serif size={28}>{FREE_PLAN.price}</Txt>
          <Txt color={colors.muted}>{FREE_PLAN.detail} Daily verse, prayer, a journal, and the full public-domain Bible.</Txt>
        </Card>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
          {PLANS.filter(isPaidPlan).map((plan) => (
            <View key={plan.id} style={{ flexGrow: 1, flexBasis: 260, minWidth: 0 }}>
              <Card style={{ borderWidth: plan.best ? 2 : 1, borderColor: plan.best ? colors.accent : colors.border, gap: 10 }}>
                {plan.top ? <Txt weight={700} color={colors.accent}>Highest plan</Txt> : null}
                {plan.best ? <Txt weight={700} color={colors.accent}>Best value</Txt> : null}
                <Txt size={22} weight={700}>{plan.name}</Txt>
                <Txt serif size={32}>{plan.price}</Txt>
                <Txt color={colors.muted}>{plan.detail}</Txt>
                {plan.points.map((point) => (
                  <View key={point} style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                    <Feather name="check" size={16} color={colors.accent} />
                    <Txt>{point}</Txt>
                  </View>
                ))}
                <Button
                  label="Subscribe"
                  accessibilityLabel={`Subscribe to ${plan.name}`}
                  testID={plan.id === 'premium-monthly' ? 'upgrade' : `checkout-${plan.id}`}
                  href={plan.checkoutUrl}
                  accessibilityRole="link"
                  onPress={
                    Platform.OS === 'web'
                      ? undefined
                      : () => {
                          void Linking.openURL(plan.checkoutUrl)
                        }
                  }
                />
              </Card>
            </View>
          ))}
        </View>
        <Card>
          <Txt weight={700} color={colors.accent}>Highest plan</Txt>
          <Txt size={22} weight={700}>{CHURCH_PLAN.name}</Txt>
          <Txt serif size={28}>{CHURCH_PLAN.price}</Txt>
          <Txt color={colors.muted}>{CHURCH_PLAN.detail}</Txt>
          <Txt>The highest plan. Prayer groups, a prayer wall, sessions, shared plans, church admin, and Premium for members while they belong to that church. No price until it is agreed.</Txt>
          <Link href="/contact" asChild>
            <Button label="Contact us" />
          </Link>
        </Card>
        <Txt weight={700}>What is included</Txt>
        <Txt>Daily Bread includes the full WEB and KJV text, bookmarks, highlights, notes, device read-aloud, the daily verse, a journal, and Advent. Still Waters adds the fuller sleep library, every story, and more companion questions. Family Table adds up to six profiles. Fellowship adds the group tools. Bible text is never behind a paywall.</Txt>
        <Txt color={colors.muted}>A scholarship can be requested from the contact page. Fellowship is contact only.</Txt>
      </Column>
    </Screen>
  )
}
