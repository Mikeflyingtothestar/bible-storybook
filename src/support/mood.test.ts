import { describe, expect, it } from 'vitest'

import { MOODS, routeForMood } from './mood'

describe('mood routes', () => {
  it('sends each feeling to one short place', () => {
    expect(routeForMood('calm')).toEqual({ href: '/bible/PSA/23', label: 'Read Psalm 23' })
    expect(routeForMood('grateful').href).toBe('/journal')
    expect(routeForMood('anxious').href).toBe('/bible/MAT/6')
    expect(routeForMood('sad').label).toBe('Stay with Psalm 23')
    expect(routeForMood('tired').href).toBe('/bible/PSA/121')
    expect(routeForMood('hopeful').href).toBe('/bible/JHN/1')
    for (const mood of MOODS) {
      const route = routeForMood(mood)
      expect(route.href.startsWith('/')).toBe(true)
      expect(route.label.length).toBeGreaterThan(8)
    }
  })
})