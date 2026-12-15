import { expect, it } from 'vitest'
import { optionLabel, optionShortcut } from '../answer-options'

it('labels long lists and continues after Z', () => {
  expect([0, 5, 6, 9, 25, 26, 27].map(optionLabel)).toEqual(['A', 'F', 'G', 'J', 'Z', 'AA', 'AB'])
})

it('maps the digit row to existing answers only and preserves flag and bookmark shortcuts', () => {
  expect([...'1234567890'].map(key => optionShortcut(key, 10))).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
  for (const key of ['0', '9', 'f', 'b', 'Enter']) expect(optionShortcut(key, 8)).toBeUndefined()
})
