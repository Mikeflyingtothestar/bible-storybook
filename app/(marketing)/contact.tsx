import { useState } from 'react'
import { Pressable, TextInput, View } from 'react-native'

import { Column, Screen, Txt, fontSans } from '@/src/components/ui'
import { SiteFooter } from '@/src/marketing/chrome'
import { usePageMeta } from '@/src/marketing/meta'
import { supabase } from '@/src/lib/supabase'
import { useAppTheme } from '@/src/theme/ThemeProvider'

const TOPICS = [
  'General question',
  'Help with my account',
  'Plans and billing',
  'Church or group enquiry',
  'Report a problem or safety concern',
  'Privacy request',
  'Accessibility feedback',
  'Press',
  'Something else',
]

function visitorKey(): string {
  if (typeof localStorage === 'undefined') return ''
  const existing = localStorage.getItem('bible-storybook-visitor')
  if (existing) return existing
  const next = Math.random().toString(36).slice(2) + Date.now().toString(36)
  localStorage.setItem('bible-storybook-visitor', next)
  return next
}

export default function ContactPage() {
  const { colors } = useAppTheme()
  usePageMeta('Contact us | Bible Storybook', 'Questions, feedback, or a church enquiry for StarfetchX in Penang, Malaysia.')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState(TOPICS[0] ?? 'General question')
  const [church, setChurch] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('')
  const [note, setNote] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  async function submit() {
    if (website.trim()) {
      setSent(true)
      setNote('Thank you. Your message is on its way to our team.')
      return
    }
    if (name.trim().length < 1 || name.trim().length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 10 || message.trim().length > 2000 || !consent) {
      setNote('Check your name, email, message (10 to 2,000 characters), and the consent box.')
      return
    }
    const { error } = await supabase.from('contact_messages').insert({
      name: name.trim(),
      email: email.trim(),
      topic,
      church: church.trim().slice(0, 120),
      message: message.trim(),
      visitor_key: visitorKey(),
    })
    if (error) {
      setSent(false)
      setNote(error.message.toLowerCase().includes('rate') ? 'You have sent a few messages already. Please wait a little and try again.' : 'That did not send. Please try again, or write to mike@starfetchx.com.')
      return
    }
    void supabase.functions.invoke('contact', { body: { name, email, topic, church, message } }).catch(() => undefined)
    setSent(true)
    setNote('Thank you. Your message is saved for our team. We will reply to the email you gave.')
  }

  return (
    <Screen testID="contact">
      <Column width={720} style={{ paddingTop: 28, gap: 12 }}>
        <Txt size={40} weight={700} serif>We would like to hear from you.</Txt>
        <Txt>Questions, ideas, a problem, or a church that wants to try group features. A real person reads these. We are in Penang, Malaysia (UTC+8).</Txt>
        <Field label="Your name" value={name} onChange={setName} testID="contact-name" />
        <Field label="Email" value={email} onChange={setEmail} testID="contact-email" />
        <Txt weight={700}>What is this about?</Txt>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {TOPICS.map((item) => (
            <Pressable key={item} accessibilityRole="button" onPress={() => setTopic(item)} style={{ minHeight: 44, paddingHorizontal: 12, borderRadius: 999, justifyContent: 'center', backgroundColor: topic === item ? colors.accent : colors.surface }}>
              <Txt color={topic === item ? colors.onAccent : colors.text}>{item}</Txt>
            </Pressable>
          ))}
        </View>
        {topic === 'Church or group enquiry' ? <Field label="Church name and approximate size" value={church} onChange={setChurch} /> : null}
        <Field label="Message" value={message} onChange={setMessage} testID="contact-message" multiline />
        <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: consent }} onPress={() => setConsent((value) => !value)} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Txt>I agree that StarfetchX may use these details to reply to me. See the Privacy Policy.</Txt>
        </Pressable>
        <TextInput accessibilityElementsHidden importantForAccessibility="no-hide-descendants" value={website} onChangeText={setWebsite} autoComplete="off" style={{ position: 'absolute', left: -9999, height: 1, width: 1 }} />
        <Pressable accessibilityRole="button" accessibilityLabel="Send message" testID="contact-send" onPress={() => void submit()} style={{ minHeight: 48, borderRadius: 999, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
          <Txt weight={700} color={colors.onAccent}>Send message</Txt>
        </Pressable>
        {note ? <View testID={sent ? 'contact-success' : 'contact-error'}><Txt>{note}</Txt></View> : null}
        <Txt>Email: mike@starfetchx.com</Txt>
        <Txt>Account download and deletion are in Settings after you sign in.</Txt>
        <Txt>If you or someone near you may be in danger, call your local emergency number. findahelpline.com lists helplines. In Malaysia, Befrienders Kuala Lumpur is at befrienders.org.my. We are not an emergency service.</Txt>
        <SiteFooter />
      </Column>
    </Screen>
  )
}

function Field({ label, value, onChange, testID, multiline }: { label: string; value: string; onChange: (value: string) => void; testID?: string; multiline?: boolean }) {
  const { colors } = useAppTheme()
  return (
    <View style={{ gap: 6 }}>
      <Txt weight={700}>{label}</Txt>
      <TextInput
        accessibilityLabel={label}
        testID={testID}
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        style={{ minHeight: multiline ? 120 : 48, borderWidth: 1, borderColor: colors.border, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, color: colors.text, fontFamily: fontSans(), backgroundColor: colors.surface }}
      />
    </View>
  )
}
