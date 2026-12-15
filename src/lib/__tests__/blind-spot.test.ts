import { expect, it } from 'vitest'
import { lookFromPointer, steps, turn } from '@/components/blind-spot/view'
import { cabin, cyclist, street } from '@/components/blind-spot/models'

it('moves only the bicycle first, then only the viewpoint', () => {
  const [mirror, blind, shoulder] = steps
  expect(mirror.z).toBeGreaterThan(blind.z)
  expect([mirror.yaw, mirror.pitch]).toEqual([blind.yaw, blind.pitch])
  expect(shoulder.z).toBe(blind.z)
  expect(shoulder.yaw).toBeGreaterThan(90)
})

it('allows shoulder checks on both sides and limits pitch and yaw', () => {
  expect(turn(steps[0], 1000, 1000)).toEqual({ yaw: 155, pitch: 25 })
  expect(turn(steps[0], -1000, -1000)).toEqual({ yaw: -135, pitch: -32 })
})

it('maps pointer position without clicking to left/right and up/down look', () => {
  const center = lookFromPointer(steps[0], 0, 0)
  expect(center).toEqual({ yaw: steps[0].yaw, pitch: steps[0].pitch })
  const left = lookFromPointer(steps[0], -0.5, 0)
  expect(left.yaw).toBeGreaterThan(center.yaw)
  const right = lookFromPointer(steps[0], 0.5, 0)
  expect(right.yaw).toBeLessThan(center.yaw)
})

it('keeps procedural geometry finite and bounded without texture downloads', () => {
  let triangles = 0
  for (const build of [street, cabin, cyclist]) {
    const mesh = build()
    expect(mesh.material.map).toBeNull()
    const vertices = mesh.geometry.attributes.position
    expect(vertices.array.every(Number.isFinite)).toBe(true)
    triangles += vertices.count / 3
    mesh.geometry.dispose()
    mesh.material.dispose()
  }
  expect(triangles).toBeLessThan(20000)
})
