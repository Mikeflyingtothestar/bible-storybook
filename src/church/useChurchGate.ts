import { useEffect, useState } from 'react'
import { Platform } from 'react-native'

import { supabase } from '@/src/lib/supabase'

import { churchMode, type ChurchMode } from './access'

const PREVIEW_KEY = 'bible-storybook-church-preview'

export function readChurchPreview(): boolean {
  if (Platform.OS !== 'web' || typeof localStorage === 'undefined') return false
  return localStorage.getItem(PREVIEW_KEY) === '1'
}

export function rememberChurchPreview(): void {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') localStorage.setItem(PREVIEW_KEY, '1')
}

export function useChurchGate(): { mode: ChurchMode; preview: () => void } {
  const [mode, setMode] = useState<ChurchMode>(readChurchPreview() ? 'preview' : 'locked')

  useEffect(() => {
    let gone = false
    void supabase.auth.getUser().then(async ({ data }) => {
      const user = data.user
      if (!user || gone) {
        if (!gone && readChurchPreview()) setMode('preview')
        return
      }
      const { data: row } = await supabase.from('entitlements').select('source, expires_at').eq('user_id', user.id).maybeSingle()
      const expires = row?.expires_at ? Date.parse(String(row.expires_at)) : null
      const entitled = row?.source === 'church' && (expires === null || expires > Date.now())
      if (!gone) setMode(churchMode(Boolean(entitled), readChurchPreview()))
    })
    return () => {
      gone = true
    }
  }, [])

  return {
    mode,
    preview: () => {
      rememberChurchPreview()
      setMode((current) => (current === 'open' ? 'open' : 'preview'))
    },
  }
}
