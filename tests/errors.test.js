import { describe, expect, test } from '@jest/globals'

import { ProviderError, ProviderErrorReason, TransactionError, TransactionErrorReason } from '../index.js'

const HASH = '0x4f8a5b2c1d3e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a'

describe('ProviderError', () => {
  test('should carry the hash of a transaction that may have been broadcast', () => {
    const error = new ProviderError('The request timed out.', { reason: ProviderErrorReason.REQUEST_TIMEOUT, hash: HASH })

    expect(error.hash).toBe(HASH)
    expect(error.reason).toBe(ProviderErrorReason.REQUEST_TIMEOUT)
  })

  test('should have no hash when none is given', () => {
    const error = new ProviderError('The request timed out.', { reason: ProviderErrorReason.REQUEST_TIMEOUT })

    expect(error.hash).toBeUndefined()
  })
})

describe('TransactionError', () => {
  test('should carry the hash of a transaction that may have been broadcast', () => {
    const error = new TransactionError('Insufficient balance.', { reason: TransactionErrorReason.INSUFFICIENT_BALANCE, hash: HASH })

    expect(error.hash).toBe(HASH)
    expect(error.reason).toBe(TransactionErrorReason.INSUFFICIENT_BALANCE)
  })

  test('should have no hash when none is given', () => {
    const error = new TransactionError('Insufficient balance.', { reason: TransactionErrorReason.INSUFFICIENT_BALANCE })

    expect(error.hash).toBeUndefined()
  })
})
