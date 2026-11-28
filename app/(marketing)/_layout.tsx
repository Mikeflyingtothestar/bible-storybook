import { Stack } from 'expo-router'
import { View } from 'react-native'

import { SiteHeader } from '@/src/marketing/chrome'

export default function MarketingLayout() {
  return (
    <View style={{ flex: 1 }}>
      <SiteHeader />
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }} />
      </View>
    </View>
  )
}
