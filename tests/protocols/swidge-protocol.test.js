import { afterEach, beforeEach, describe, expect, jest, test } from '@jest/globals'

import { SwidgeProtocol } from '../../src/protocols/index.js'

const swidgeMock = jest.fn()

const quoteSwidgeMock = jest.fn()

class DummySwidgeProtocol extends SwidgeProtocol {
  async quoteSwidge (options) {
    return quoteSwidgeMock(options)
  }

  async swidge (options) {
    return swidgeMock(options)
  }
}

const TOKEN_IN = '0xdAC17F958D2ee523a2206206994597C13D831ec7'
const TOKEN_OUT = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'
const RECIPIENT = '0xa460AEbce0d3A4BecAd8ccf9D6D4861296c503Bd'

const DUMMY_SWIDGE_ID = 'dummy-swidge-id'
const DUMMY_SWIDGE_HASH = '0x5f4e3d2c1b0a99887766554433221100ffeeddccbbaa99887766554433221100'

const DUMMY_FEES = [
  { type: 'network', amount: 1_000n, token: 'ETH' },
  { type: 'network', amount: 500n, token: 'ETH' },
  { type: 'protocol', amount: 300n, token: 'ETH' },
  { type: 'protocol', amount: 200n, token: 'ETH' },
  { type: 'other', amount: 50n, token: TOKEN_IN }
]

const DUMMY_OTHER_FEES = [
  { type: 'other', amount: 50n, token: TOKEN_IN }
]

const SWAP_OPTIONS = { fromToken: TOKEN_IN, toToken: TOKEN_OUT, recipient: RECIPIENT, fromTokenAmount: 1_000_000n }

const EXPECTED_SWAP_SWIDGE_OPTIONS = {
  fromToken: TOKEN_IN,
  toToken: TOKEN_OUT,
  recipient: RECIPIENT,
  fromTokenAmount: 1_000_000n,
  toTokenAmount: undefined,
  minAmountOut: undefined
}

const EXACT_OUT_SWAP_OPTIONS = { fromToken: TOKEN_IN, toToken: TOKEN_OUT, recipient: RECIPIENT, toTokenAmount: 990_000n, minAmountOut: 985_000n }

const EXPECTED_EXACT_OUT_SWAP_SWIDGE_OPTIONS = {
  fromToken: TOKEN_IN,
  toToken: TOKEN_OUT,
  recipient: RECIPIENT,
  fromTokenAmount: undefined,
  toTokenAmount: 990_000n,
  minAmountOut: 985_000n
}

const BRIDGE_OPTIONS = { toChain: 'arbitrum', recipient: RECIPIENT, fromToken: TOKEN_IN, fromTokenAmount: 1_000_000n }

const EXPECTED_BRIDGE_SWIDGE_OPTIONS = {
  fromToken: TOKEN_IN,
  toToken: TOKEN_IN,
  toChain: 'arbitrum',
  recipient: RECIPIENT,
  fromTokenAmount: 1_000_000n
}

describe('SwidgeProtocol', () => {
  afterEach(() => {
    swidgeMock.mockReset()
    quoteSwidgeMock.mockReset()
  })

  describe('swap', () => {
    let protocol

    beforeEach(() => {
      protocol = new DummySwidgeProtocol()
    })
    test('should return the swidge hash and the sum of the network fees', async () => {
      swidgeMock.mockResolvedValue({ id: DUMMY_SWIDGE_ID, hash: DUMMY_SWIDGE_HASH, fees: DUMMY_FEES, fromTokenAmount: 1_000_000n, toTokenAmount: 990_000n })

      const result = await protocol.swap(SWAP_OPTIONS)

      expect(swidgeMock).toHaveBeenCalledWith(EXPECTED_SWAP_SWIDGE_OPTIONS)
      expect(result).toEqual({ hash: DUMMY_SWIDGE_HASH, fee: 1_500n, fromTokenAmount: 1_000_000n, toTokenAmount: 990_000n })
    })

    test('should return the swidge id as hash if the swidge has no hash', async () => {
      swidgeMock.mockResolvedValue({ id: DUMMY_SWIDGE_ID, fees: DUMMY_FEES, fromTokenAmount: 1_000_000n, toTokenAmount: 990_000n })

      const result = await protocol.swap(SWAP_OPTIONS)

      expect(swidgeMock).toHaveBeenCalledWith(EXPECTED_SWAP_SWIDGE_OPTIONS)
      expect(result).toEqual({ hash: DUMMY_SWIDGE_ID, fee: 1_500n, fromTokenAmount: 1_000_000n, toTokenAmount: 990_000n })
    })

    test('should return a zero fee if the swidge has no network fees', async () => {
      swidgeMock.mockResolvedValue({ id: DUMMY_SWIDGE_ID, hash: DUMMY_SWIDGE_HASH, fees: DUMMY_OTHER_FEES, fromTokenAmount: 1_000_000n, toTokenAmount: 990_000n })

      const result = await protocol.swap(SWAP_OPTIONS)

      expect(swidgeMock).toHaveBeenCalledWith(EXPECTED_SWAP_SWIDGE_OPTIONS)
      expect(result).toEqual({ hash: DUMMY_SWIDGE_HASH, fee: 0n, fromTokenAmount: 1_000_000n, toTokenAmount: 990_000n })
    })

    test('should forward the exact-out amount and the min. amount out', async () => {
      swidgeMock.mockResolvedValue({ id: DUMMY_SWIDGE_ID, hash: DUMMY_SWIDGE_HASH, fees: DUMMY_FEES, fromTokenAmount: 1_010_000n, toTokenAmount: 990_000n })

      const result = await protocol.swap(EXACT_OUT_SWAP_OPTIONS)

      expect(swidgeMock).toHaveBeenCalledWith(EXPECTED_EXACT_OUT_SWAP_SWIDGE_OPTIONS)
      expect(result).toEqual({ hash: DUMMY_SWIDGE_HASH, fee: 1_500n, fromTokenAmount: 1_010_000n, toTokenAmount: 990_000n })
    })
  })

  describe('quoteSwap', () => {
    let protocol

    beforeEach(() => {
      protocol = new DummySwidgeProtocol()
    })
    test('should return the sum of the network fees', async () => {
      quoteSwidgeMock.mockResolvedValue({ fees: DUMMY_FEES, fromTokenAmount: 1_000_000n, toTokenAmount: 990_000n, toTokenAmountMin: 985_000n })

      const result = await protocol.quoteSwap(SWAP_OPTIONS)

      expect(quoteSwidgeMock).toHaveBeenCalledWith(EXPECTED_SWAP_SWIDGE_OPTIONS)
      expect(result).toEqual({ fee: 1_500n, fromTokenAmount: 1_000_000n, toTokenAmount: 990_000n })
    })

    test('should forward the exact-out amount and the min. amount out', async () => {
      quoteSwidgeMock.mockResolvedValue({ fees: DUMMY_FEES, fromTokenAmount: 1_010_000n, toTokenAmount: 990_000n, toTokenAmountMin: 985_000n })

      const result = await protocol.quoteSwap(EXACT_OUT_SWAP_OPTIONS)

      expect(quoteSwidgeMock).toHaveBeenCalledWith(EXPECTED_EXACT_OUT_SWAP_SWIDGE_OPTIONS)
      expect(result).toEqual({ fee: 1_500n, fromTokenAmount: 1_010_000n, toTokenAmount: 990_000n })
    })
  })

  describe('bridge', () => {
    let protocol

    beforeEach(() => {
      protocol = new DummySwidgeProtocol()
    })
    test('should return the swidge hash, network fee and bridge fee', async () => {
      swidgeMock.mockResolvedValue({ id: DUMMY_SWIDGE_ID, hash: DUMMY_SWIDGE_HASH, fees: DUMMY_FEES, fromTokenAmount: 1_000_000n, toTokenAmount: 999_500n })

      const result = await protocol.bridge(BRIDGE_OPTIONS)

      expect(swidgeMock).toHaveBeenCalledWith(EXPECTED_BRIDGE_SWIDGE_OPTIONS)
      expect(result).toEqual({ hash: DUMMY_SWIDGE_HASH, fee: 1_500n, bridgeFee: 500n })
    })

    test('should return the swidge id as hash if the swidge has no hash', async () => {
      swidgeMock.mockResolvedValue({ id: DUMMY_SWIDGE_ID, fees: DUMMY_FEES, fromTokenAmount: 1_000_000n, toTokenAmount: 999_500n })

      const result = await protocol.bridge(BRIDGE_OPTIONS)

      expect(swidgeMock).toHaveBeenCalledWith(EXPECTED_BRIDGE_SWIDGE_OPTIONS)
      expect(result).toEqual({ hash: DUMMY_SWIDGE_ID, fee: 1_500n, bridgeFee: 500n })
    })

    test('should return zero fees if the swidge has no network or protocol fees', async () => {
      swidgeMock.mockResolvedValue({ id: DUMMY_SWIDGE_ID, hash: DUMMY_SWIDGE_HASH, fees: DUMMY_OTHER_FEES, fromTokenAmount: 1_000_000n, toTokenAmount: 999_950n })

      const result = await protocol.bridge(BRIDGE_OPTIONS)

      expect(swidgeMock).toHaveBeenCalledWith(EXPECTED_BRIDGE_SWIDGE_OPTIONS)
      expect(result).toEqual({ hash: DUMMY_SWIDGE_HASH, fee: 0n, bridgeFee: 0n })
    })
  })

  describe('quoteBridge', () => {
    let protocol

    beforeEach(() => {
      protocol = new DummySwidgeProtocol()
    })
    test('should return the network fee and bridge fee', async () => {
      quoteSwidgeMock.mockResolvedValue({ fees: DUMMY_FEES, fromTokenAmount: 1_000_000n, toTokenAmount: 999_500n, toTokenAmountMin: 999_500n })

      const result = await protocol.quoteBridge(BRIDGE_OPTIONS)

      expect(quoteSwidgeMock).toHaveBeenCalledWith(EXPECTED_BRIDGE_SWIDGE_OPTIONS)
      expect(result).toEqual({ fee: 1_500n, bridgeFee: 500n })
    })
  })
})
