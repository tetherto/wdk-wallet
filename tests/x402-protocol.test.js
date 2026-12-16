import { describe, expect, test } from '@jest/globals'

import { IX402Protocol, NotImplementedError, X402Protocol } from '@tetherto/wdk-wallet/protocols'

import LocalX402Protocol, { IX402Protocol as LocalIX402Protocol } from '../src/protocols/x402-protocol.js'

const ACCOUNT = { getAddress: async () => '0xa460AEbce0d3A4BecAd8ccf9D6D4861296c503Bd' }

const CONFIG = { network: 'eip155:84532' }

describe('X402Protocol', () => {
  test('should be exported from @tetherto/wdk-wallet/protocols', () => {
    expect(X402Protocol).toBe(LocalX402Protocol)
    expect(IX402Protocol).toBe(LocalIX402Protocol)
  })

  test('should store the account and the config', () => {
    const protocol = new X402Protocol(ACCOUNT, CONFIG)

    expect(protocol._account).toBe(ACCOUNT)
    expect(protocol._config).toBe(CONFIG)
  })

  test('should default the config to an empty object', () => {
    expect(new X402Protocol(ACCOUNT)._config).toEqual({})
  })

  test('should throw NotImplementedError from authorizePayment when not implemented', async () => {
    await expect(new X402Protocol(ACCOUNT).authorizePayment({})).rejects.toThrow(NotImplementedError)
    await expect(new IX402Protocol().authorizePayment({})).rejects.toThrow(NotImplementedError)
  })

  test('should run authorizePayment of a subclass that implements it', async () => {
    class TestX402Protocol extends X402Protocol {
      async authorizePayment (request) {
        return { status: 'rejected', error: new Error(`${this._config.network}:${request.intent.paymentId}`) }
      }
    }

    const result = await new TestX402Protocol(ACCOUNT, CONFIG).authorizePayment({ intent: { paymentId: 'p-1' } })

    expect(result.status).toBe('rejected')
    expect(result.error.message).toBe('eip155:84532:p-1')
  })
})
