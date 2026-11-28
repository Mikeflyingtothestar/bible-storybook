import { describe, expect, it } from 'vitest'

import { canEnterChurch, canWriteChurch, churchMode } from './access'
import { canAdmin, canModerate, groupProgress, memberRoom, presenceIsLive } from './rules'
import { distressDetected } from '../companion/answer'

describe('church plan gate', () => {
  it('locks everyone who is not entitled, and preview cannot write', () => {
    expect(churchMode(false, false)).toBe('locked')
    expect(churchMode(false, true)).toBe('preview')
    expect(churchMode(true, false)).toBe('open')
    expect(canWriteChurch('open')).toBe(true)
    expect(canWriteChurch('preview')).toBe(false)
    expect(canWriteChurch('locked')).toBe(false)
    expect(canEnterChurch('locked', 0)).toBe(false)
    expect(canEnterChurch('locked', 1)).toBe(true)
  })
})

describe('group roles', () => {
  it('lets leaders moderate and only owners or admins reset an invite', () => {
    expect(canModerate('leader')).toBe(true)
    expect(canModerate('member')).toBe(false)
    expect(canAdmin('admin')).toBe(true)
    expect(canAdmin('leader')).toBe(false)
    expect(memberRoom(149, 150)).toBe(true)
    expect(memberRoom(150, 150)).toBe(false)
    expect(groupProgress(3, 12)).toBe(25)
  })

  it('treats a self-harm prayer request as a crisis, not a wall post', () => {
    expect(distressDetected('I want to die')).toBe(true)
    expect(distressDetected('please pray for my exam')).toBe(false)
    expect(presenceIsLive(new Date(1_000).toISOString(), 10_000)).toBe(true)
    expect(presenceIsLive(new Date(1_000).toISOString(), 40_000)).toBe(false)
  })
})
