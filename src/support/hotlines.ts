export type Hotline = {
  id: 'MY' | 'SG' | 'US' | 'UK'
  place: string
  name: string
  phone: string
  url: string
}

/** Public crisis lines. The card still says to call local emergency services. */
export const HOTLINES: readonly Hotline[] = [
  { id: 'MY', place: 'Malaysia', name: 'Befrienders KL', phone: '03-7627 2929', url: 'https://www.befrienders.org.my/' },
  { id: 'SG', place: 'Singapore', name: 'Samaritans of Singapore', phone: '1767', url: 'https://www.sos.org.sg/' },
  { id: 'US', place: 'United States', name: '988 Suicide & Crisis Lifeline', phone: '988', url: 'https://988lifeline.org/' },
  { id: 'UK', place: 'United Kingdom', name: 'Samaritans', phone: '116 123', url: 'https://www.samaritans.org/' },
]

export function hotlineLine(item: Hotline): string {
  return `${item.place} · ${item.name} · ${item.phone}`
}
