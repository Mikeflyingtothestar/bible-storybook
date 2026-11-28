import type { GroupRole } from './rules'

export type SampleMember = { id: string; name: string; role: GroupRole }
export type SampleRequest = {
  id: string
  body: string
  anonymous: boolean
  author: string
  prayed: number
  answered: string
  comments: { id: string; author: string; body: string }[]
}
export type SampleSession = {
  id: string
  title: string
  kind: 'prayer' | 'worship' | 'reading'
  startsAt: string
  timeZone: string
  recurrence: 'none' | 'weekly'
  meetingUrl: string
  passage: string
  guide: string
  present: { id: string; name: string }[]
}

export type SampleCommunity = {
  id: string
  name: string
  description: string
  cover: 'sunrise' | 'water' | 'leaves' | 'kells'
  invite: string
  members: SampleMember[]
  announcements: string[]
  groups: {
    id: string
    name: string
    description: string
    requests: SampleRequest[]
    sessions: SampleSession[]
    plan: { day: number; title: string; ref: string; done: number }[]
  }[]
}

export const SAMPLE_COMMUNITY: SampleCommunity = {
  id: 'preview-community',
  name: 'Harbour Light',
  description: 'A neighbourhood church of about 120 people. This preview is not a live congregation.',
  cover: 'sunrise',
  invite: 'PREVIEW1',
  members: [
    { id: 'm1', name: 'Amina', role: 'owner' },
    { id: 'm2', name: 'Joseph', role: 'leader' },
    { id: 'm3', name: 'Ruth', role: 'member' },
  ],
  announcements: ['Thursday prayer moves to 8pm this week. Bring nothing but yourself.'],
  groups: [
    {
      id: 'preview-group',
      name: 'Weeknight circle',
      description: 'Twelve people. Requests stay in this circle.',
      requests: [
        {
          id: 'r1',
          body: 'Please pray for a calm night before a hard conversation at work.',
          anonymous: false,
          author: 'Ruth',
          prayed: 4,
          answered: '',
          comments: [{ id: 'c1', author: 'Joseph', body: 'Praying for steady words.' }],
        },
        {
          id: 'r2',
          body: 'A quiet request for my parent in hospital.',
          anonymous: true,
          author: 'Hidden',
          prayed: 7,
          answered: 'They came home on Wednesday.',
          comments: [],
        },
      ],
      sessions: [
        {
          id: 'preview-session',
          title: 'Evening prayer',
          kind: 'prayer',
          startsAt: '2026-11-28T12:00:00.000Z',
          timeZone: 'Asia/Kuala_Lumpur',
          recurrence: 'weekly',
          meetingUrl: '',
          passage: 'Psalm 23',
          guide: 'Read the psalm slowly. Leave a minute of quiet after verse 4.',
          present: [
            { id: 'm2', name: 'Joseph' },
            { id: 'm3', name: 'Ruth' },
          ],
        },
      ],
      plan: [
        { day: 1, title: 'Still water', ref: 'Psalm 23:1–2', done: 8 },
        { day: 2, title: 'The valley', ref: 'Psalm 23:4', done: 5 },
        { day: 3, title: 'Coming in', ref: 'Psalm 121:8', done: 0 },
      ],
    },
  ],
}

export const SAMPLE_STATS = {
  activeMembers: 86,
  sessionsHeld: 14,
  prayersPrayed: 240,
}
