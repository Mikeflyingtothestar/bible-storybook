import { describe, expect, it } from 'vitest'

import { familyNight } from './familyNight'

describe('family night', () => {
  it('asks from the story’s own scenes and does not invent a verse', () => {
    const night = familyNight({ title: 'Noah', scenes: [{ caption: 'A good man' }, { caption: 'The bow' }] })
    expect(night.questions[0]).toContain('A good man')
    expect(night.questions[1]).toContain('The bow')
    expect(night.prayer).toContain('Noah')
    expect(night.activity).toContain('A good man')
    expect(JSON.stringify(night)).not.toMatch(/GEN\.|PSA\./)
  })
})
