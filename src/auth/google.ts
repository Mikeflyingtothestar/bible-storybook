import { useEffect, useState } from 'react'

import { supabase } from '@/src/lib/supabase'

/** Hidden until the Google provider is actually switched on. */
export function useGoogleAuthEnabled(): boolean {
  const [enabled, setEnabled] = useState(process.env.EXPO_PUBLIC_AUTH_GOOGLE === 'true')

  useEffect(() => {
    if (process.env.EXPO_PUBLIC_AUTH_GOOGLE === 'true') return
    let gone = false
    void supabase
      .from('feature_flags')
      .select('enabled')
      .eq('key', 'google_auth')
      .maybeSingle()
      .then(({ data }) => {
        if (!gone) setEnabled(Boolean(data?.enabled))
      })
    return () => {
      gone = true
    }
  }, [])

  return enabled
}
