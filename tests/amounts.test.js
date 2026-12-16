import { describe, expect, test } from '@jest/globals'

import { assertSafeAmount, ValueError } from '../index.js'

describe('assertSafeAmount', () => {
  test.each([
    ['zero', 0],
    ['the largest safe integer', Number.MAX_SAFE_INTEGER],
    ['the smallest safe integer', -Number.MAX_SAFE_INTEGER],
    ['a fractional number', 28999999.999999996],
    ['a bigint above the safe integer range', 2n ** 64n],
    ['a negative bigint', -1n]
  ])('should accept %s', (_, amount) => {
    expect(() => assertSafeAmount(amount, 'value')).not.toThrow()
  })

  test.each([
    ['a number above the safe integer range', Number.MAX_SAFE_INTEGER + 1],
    ['a number below the safe integer range', -Number.MAX_SAFE_INTEGER - 1],
    ['NaN', NaN],
    ['infinity', Infinity]
  ])('should throw a value error for %s', (_, amount) => {
    expect(() => assertSafeAmount(amount, 'value'))
      .toThrow(new ValueError(`value must be a bigint or a number within the safe integer range: ${amount}.`))
  })
})
