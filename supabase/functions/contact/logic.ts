export type ContactInput = {
  name?: string
  email?: string
  topic?: string
  church?: string
  message?: string
}

export type ContactMessage = {
  name: string
  email: string
  topic: string
  church: string
  message: string
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Returns a saved-row shape, or null when the body would not pass the contact table checks. */
export function normaliseContact(body: ContactInput | null): ContactMessage | null {
  if (!body) return null
  const name = (body.name ?? '').trim()
  const email = (body.email ?? '').trim()
  const topic = (body.topic ?? '').trim().replace(/[\r\n]/g, ' ')
  const church = (body.church ?? '').trim().slice(0, 120)
  const message = (body.message ?? '').trim()
  if (name.length < 1 || name.length > 80) return null
  if (email.length < 6 || email.length > 120 || !EMAIL.test(email)) return null
  if (topic.length < 1 || topic.length > 80) return null
  if (message.length < 10 || message.length > 2000) return null
  return { name, email, topic, church, message }
}
