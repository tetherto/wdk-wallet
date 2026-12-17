import { describe, expect, test } from '@jest/globals'

import { assertAmount, ValueError } from '../index.js'

describe('assertAmount', () => {
  test.each([
    ['zero', 0],
    ['the largest safe integer', Number.MAX_SAFE_INTEGER],
    ['the smallest safe integer', -Number.MAX_SAFE_INTEGER],
    ['a fractional number', 28999999.999999996],
    ['a bigint above the safe integer range', 2n ** 64n],
    ['a negative bigint', -1n]
  ])('should accept %s', (_, amount) => {
    expect(() => assertAmount(amount, 'value')).not.toThrow()
  })

  test.each([
    ['a number above the safe integer range', Number.MAX_SAFE_INTEGER + 1],
    ['a number below the safe integer range', -Number.MAX_SAFE_INTEGER - 1],
    ['NaN', NaN],
    ['infinity', Infinity]
  ])('should throw a value error for %s', (_, amount) => {
    expect(() => assertAmount(amount, 'value'))
      .toThrow(new ValueError(`value must be a bigint or a number within the safe integer range: ${amount}.`))
  })

  test.each([
    ['a positive integer number', 1],
    ['a positive bigint', 1n]
  ])('should accept %s when positive and integer are required', (_, amount) => {
    expect(() => assertAmount(amount, 'value', { positive: true, integer: true })).not.toThrow()
  })

  test('should throw a value error for a fractional number when integer is required', () => {
    expect(() => assertAmount(1.5, 'value', { integer: true }))
      .toThrow(new ValueError('value must be an integer: 1.5.'))
  })

  test.each([
    ['zero', 0],
    ['a negative number', -1],
    ['a negative bigint', -1n]
  ])('should throw a value error for %s when positive is required', (_, amount) => {
    expect(() => assertAmount(amount, 'value', { positive: true }))
      .toThrow(new ValueError(`value must be positive: ${amount}.`))
  })
})
