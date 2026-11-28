import { describe, expect, it } from 'vitest'

import { blogKjvQuotes, inlineQuotes, loadVersion, mismatches, sampleQuotes, storyReferences } from './check-quotes'

describe('scripture quotes match the bundled text', () => {
  const web = loadVersion('web')
  const kjv = loadVersion('kjv')

  it('ships all 66 books in World English Bible and King James', () => {
    expect(web.size).toBeGreaterThan(30000)
    expect(kjv.size).toBeGreaterThan(30000)
    expect(web.get('JHN.3.16')).toContain('For God so loved the world')
    expect(kjv.get('JHN.3.16')).toContain('only begotten Son')
  })

  it('matches every verse the app presents as scripture', () => {
    const hits = [...sampleQuotes(), ...inlineQuotes()]
    const problems = mismatches(hits, web)
    expect(problems, problems.map((item) => `${item.hit.file} ${item.hit.ref}`).join('\n')).toEqual([])
    expect(hits.length).toBeGreaterThan(150)
  })

  it('matches King James quotations in the blog', () => {
    const hits = blogKjvQuotes()
    const problems = mismatches(hits, kjv)
    expect(problems, problems.map((item) => `${item.hit.ref}\n  got: ${item.hit.text}\n  expected: ${item.expected}`).join('\n')).toEqual([])
    expect(hits.length).toBeGreaterThan(20)
  })

  it('points every story at a real World English Bible verse', () => {
    const refs = storyReferences()
    const missing = refs.filter((item) => !web.has(item.ref))
    expect(missing).toEqual([])
    expect(refs.length).toBeGreaterThan(60)
  })
})
