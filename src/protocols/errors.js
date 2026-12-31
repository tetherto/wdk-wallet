// Copyright 2024 Tether Operations Limited
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
'use strict'

import { ConfigurationError, DisposalError, InvalidTokenError, MaximumFeeExceededError, NetworkError, NoSuchElementError, NotImplementedError, ProviderError, ProviderErrorReason, ProviderRequiredError, TimeoutError, UnsupportedOperationError, ValueError, WdkError } from '../errors.js'

export { ConfigurationError, DisposalError, InvalidTokenError, MaximumFeeExceededError, NetworkError, NoSuchElementError, NotImplementedError, ProviderError, ProviderErrorReason, ProviderRequiredError, TimeoutError, UnsupportedOperationError, ValueError, WdkError }

/** @typedef {import('../errors.js').ModuleId} ModuleId */
/** @typedef {import('../errors.js').Reason} Reason */
/** @typedef {import('../errors.js').CustomReason} CustomReason */

/**
 * @typedef {Object} SwapErrorOptions
 * @property {SwapErrorReason | CustomReason} reason - The error's reason. It can be either one of the common reasons
 *   found in {@link SwapErrorReason}, or if no common reason fits the exception, a custom reason defined by the
 *   implementation itself (see {@link CustomReason}).
 */

/**
 * @typedef {Object} BridgeErrorOptions
 * @property {BridgeErrorReason | CustomReason} reason - The error's reason. It can be either one of the common reasons
 *   found in {@link BridgeErrorReason}, or if no common reason fits the exception, a custom reason defined by the
 *   implementation itself (see {@link CustomReason}).
 */

/**
 * @typedef {Object} SupplyErrorOptions
 * @property {SupplyErrorReason | CustomReason} reason - The error's reason. It can be either one of the common reasons
 *   found in {@link SupplyErrorReason}, or if no common reason fits the exception, a custom reason defined by the
 *   implementation itself (see {@link CustomReason}).
 */

/**
 * @typedef {Object} WithdrawErrorOptions
 * @property {WithdrawErrorReason | CustomReason} reason - The error's reason. It can be either one of the common
 *   reasons found in {@link WithdrawErrorReason}, or if no common reason fits the exception, a custom reason defined by
 *   the implementation itself (see {@link CustomReason}).
 */

/**
 * @typedef {Object} BorrowErrorOptions
 * @property {BorrowErrorReason | CustomReason} reason - The error's reason. It can be either one of the common reasons
 *   found in {@link BorrowErrorReason}, or if no common reason fits the exception, a custom reason defined by the
 *   implementation itself (see {@link CustomReason}).
 */

/**
 * @typedef {Object} RepayErrorOptions
 * @property {RepayErrorReason | CustomReason} reason - The error's reason. It can be either one of the common reasons
 *   found in {@link RepayErrorReason}, or if no common reason fits the exception, a custom reason defined by the
 *   implementation itself (see {@link CustomReason}).
 */

/**
 * @typedef {Object} BuyErrorOptions
 * @property {BuyErrorReason | CustomReason} reason - The error's reason. It can be either one of the common reasons
 *   found in {@link BuyErrorReason}, or if no common reason fits the exception, a custom reason defined by the
 *   implementation itself (see {@link CustomReason}).
 */

/**
 * @typedef {Object} SellErrorOptions
 * @property {SellErrorReason | CustomReason} reason - The error's reason. It can be either one of the common reasons
 *   found in {@link SellErrorReason}, or if no common reason fits the exception, a custom reason defined by the
 *   implementation itself (see {@link CustomReason}).
 */

/**
 * @typedef {Object} SwidgeErrorOptions
 * @property {SwidgeErrorReason | CustomReason} reason - The error's reason. It can be either one of the common reasons
 *   found in {@link SwidgeErrorReason}, or if no common reason fits the exception, a custom reason defined by the
 *   implementation itself (see {@link CustomReason}).
 */

/**
 * @typedef {Object} SdaErrorOptions
 * @property {SdaErrorReason | CustomReason} reason - The error's reason. It can be either one of the common reasons
 *   found in {@link SdaErrorReason}, or if no common reason fits the exception, a custom reason defined by the
 *   implementation itself (see {@link CustomReason}).
 */

/** @typedef {typeof SwapErrorReason[keyof typeof SwapErrorReason]} SwapErrorReason */

/**
 * Enum for swap error reasons.
 */
export const SwapErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the swap fails and the network or the protocol doesn't expose enough information to determine the
   * actual cause of the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the account doesn't have enough native tokens to cover the costs of the swap.
   */
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  /**
   * Thrown when the account's balance of the input token is lower than the amount to sell.
   */
  INSUFFICIENT_TOKEN_BALANCE: 'INSUFFICIENT_TOKEN_BALANCE',
  /**
   * Thrown when the input amount is higher than the max. amount in option in buy operations, or the output amount is
   * lower than the min. amount out option in sell operations.
   */
  COULD_NOT_MEET_THRESHOLD: 'COULD_NOT_MEET_THRESHOLD',
  /**
   * Thrown when the actual slippage is higher than the slippage option.
   */
  SLIPPAGE_TOO_HIGH: 'SLIPPAGE_TOO_HIGH',
  /**
   * Thrown when the protocol supports the pair of tokens, but doesn't have enough liquidity to swap the given amount
   * (e.g., the pools are too small, or the price impact exceeds the limit set by the protocol).
   */
  INSUFFICIENT_LIQUIDITY: 'INSUFFICIENT_LIQUIDITY',
  /**
   * Thrown when the protocol can't find any route between the input and output tokens, regardless of the amount
   * (e.g., the protocol doesn't list one of the tokens, or no pool connects them).
   */
  ROUTE_NOT_SUPPORTED: 'ROUTE_NOT_SUPPORTED',
  /**
   * Thrown when the network doesn't accept the nonce of the swap's transaction, or any equivalent sequence number
   * (e.g., the nonce has already been used, or is higher than the next expected one).
   */
  INVALID_NONCE: 'INVALID_NONCE',
  /**
   * Thrown when the network or the protocol fails to verify the swap's signature (e.g., the signature is malformed, or
   * has been produced by the wrong key).
   */
  INVALID_SIGNATURE: 'INVALID_SIGNATURE',
  /**
   * Thrown when the swap's validity window ends before its execution (e.g., the price offered by the protocol is no
   * longer valid, or the transaction's deadline has passed).
   */
  EXPIRED: 'EXPIRED',
  /**
   * Thrown when the execution of the swap's on-chain logic fails (e.g., the protocol is not allowed to spend the input
   * tokens).
   */
  REVERT: 'REVERT'
})

/** @typedef {typeof BridgeErrorReason[keyof typeof BridgeErrorReason]} BridgeErrorReason */

/**
 * Enum for bridge error reasons.
 */
export const BridgeErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the bridge fails and the network or the protocol doesn't expose enough information to determine the
   * actual cause of the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the account doesn't have enough native tokens to cover the costs of the bridge.
   */
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  /**
   * Thrown when the account's balance of the token to bridge is lower than the amount to send.
   */
  INSUFFICIENT_TOKEN_BALANCE: 'INSUFFICIENT_TOKEN_BALANCE',
  /**
   * Thrown when the protocol supports the route, but doesn't have enough liquidity to bridge the given amount (e.g.,
   * the amount exceeds the remaining capacity of the route to the destination chain).
   */
  INSUFFICIENT_LIQUIDITY: 'INSUFFICIENT_LIQUIDITY',
  /**
   * Thrown when the protocol can't find any route to bridge the token to the destination chain, regardless of the
   * amount (e.g., the protocol doesn't list the token, or doesn't connect the two chains).
   */
  ROUTE_NOT_SUPPORTED: 'ROUTE_NOT_SUPPORTED',
  /**
   * Thrown when the network doesn't accept the nonce of the bridge's transaction, or any equivalent sequence number
   * (e.g., the nonce has already been used, or is higher than the next expected one).
   */
  INVALID_NONCE: 'INVALID_NONCE',
  /**
   * Thrown when the network or the protocol fails to verify the bridge's signature (e.g., the signature is malformed,
   * or has been produced by the wrong key).
   */
  INVALID_SIGNATURE: 'INVALID_SIGNATURE',
  /**
   * Thrown when the bridge's validity window ends before its execution (e.g., the price offered by the protocol is no
   * longer valid, or the transaction's deadline has passed).
   */
  EXPIRED: 'EXPIRED',
  /**
   * Thrown when the execution of the bridge's on-chain logic fails on the source chain (e.g., the protocol is not
   * allowed to spend the tokens to bridge).
   */
  REVERT: 'REVERT'
})

/** @typedef {typeof SupplyErrorReason[keyof typeof SupplyErrorReason]} SupplyErrorReason */

/**
 * Enum for supply error reasons.
 */
export const SupplyErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the supply fails and the network or the protocol doesn't expose enough information to determine the
   * actual cause of the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the account doesn't have enough native tokens to cover the costs of the supply.
   */
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  /**
   * Thrown when the account's balance of the token to supply is lower than the amount to supply.
   */
  INSUFFICIENT_TOKEN_BALANCE: 'INSUFFICIENT_TOKEN_BALANCE',
  /**
   * Thrown when the supply exceeds the maximum amount of tokens that the market can currently accept (e.g., the market
   * has reached its supply cap).
   */
  MAX_SUPPLY_AMOUNT_EXCEEDED: 'MAX_SUPPLY_AMOUNT_EXCEEDED',
  /**
   * Thrown when the protocol doesn't have any market for the token to supply.
   */
  TOKEN_NOT_SUPPORTED: 'TOKEN_NOT_SUPPORTED',
  /**
   * Thrown when the protocol has a market for the token, but the market doesn't currently allow supplies (e.g., the
   * market is paused or frozen).
   */
  MARKET_UNAVAILABLE: 'MARKET_UNAVAILABLE',
  /**
   * Thrown when the network doesn't accept the nonce of the supply's transaction, or any equivalent sequence number
   * (e.g., the nonce has already been used, or is higher than the next expected one).
   */
  INVALID_NONCE: 'INVALID_NONCE',
  /**
   * Thrown when the network or the protocol fails to verify the supply's signature (e.g., the signature is malformed,
   * or has been produced by the wrong key).
   */
  INVALID_SIGNATURE: 'INVALID_SIGNATURE',
  /**
   * Thrown when the supply's validity window ends before its execution (e.g., the transaction's deadline has passed).
   */
  EXPIRED: 'EXPIRED',
  /**
   * Thrown when the execution of the supply's on-chain logic fails (e.g., the protocol is not allowed to spend the
   * tokens to supply).
   */
  REVERT: 'REVERT'
})

/** @typedef {typeof WithdrawErrorReason[keyof typeof WithdrawErrorReason]} WithdrawErrorReason */

/**
 * Enum for withdraw error reasons.
 */
export const WithdrawErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the withdraw fails and the network or the protocol doesn't expose enough information to determine the
   * actual cause of the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the account doesn't have enough native tokens to cover the costs of the withdraw.
   */
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  /**
   * Thrown when the amount to withdraw is higher than the amount of tokens that the account has supplied to the
   * protocol, or when the collateral left after the withdraw wouldn't be enough to cover the account's outstanding
   * debt.
   */
  INSUFFICIENT_COLLATERAL: 'INSUFFICIENT_COLLATERAL',
  /**
   * Thrown when the market doesn't have enough liquidity to pay out the amount to withdraw (e.g., most of the supplied
   * tokens are currently borrowed).
   */
  INSUFFICIENT_LIQUIDITY: 'INSUFFICIENT_LIQUIDITY',
  /**
   * Thrown when the withdraw exceeds the maximum amount of tokens that the market can currently pay out, regardless of
   * its liquidity (e.g., the market has reached its withdrawal cap for the current time window).
   */
  MAX_WITHDRAW_AMOUNT_EXCEEDED: 'MAX_WITHDRAW_AMOUNT_EXCEEDED',
  /**
   * Thrown when the protocol doesn't have any market for the token to withdraw.
   */
  TOKEN_NOT_SUPPORTED: 'TOKEN_NOT_SUPPORTED',
  /**
   * Thrown when the protocol has a market for the token, but the market doesn't currently allow withdraws (e.g., the
   * market is paused).
   */
  MARKET_UNAVAILABLE: 'MARKET_UNAVAILABLE',
  /**
   * Thrown when the network doesn't accept the nonce of the withdraw's transaction, or any equivalent sequence number
   * (e.g., the nonce has already been used, or is higher than the next expected one).
   */
  INVALID_NONCE: 'INVALID_NONCE',
  /**
   * Thrown when the network or the protocol fails to verify the withdraw's signature (e.g., the signature is malformed,
   * or has been produced by the wrong key).
   */
  INVALID_SIGNATURE: 'INVALID_SIGNATURE',
  /**
   * Thrown when the withdraw's validity window ends before its execution (e.g., the transaction's deadline has passed).
   */
  EXPIRED: 'EXPIRED',
  /**
   * Thrown when the execution of the withdraw's on-chain logic fails (e.g., the recipient can't receive the tokens).
   */
  REVERT: 'REVERT'
})

/** @typedef {typeof BorrowErrorReason[keyof typeof BorrowErrorReason]} BorrowErrorReason */

/**
 * Enum for borrow error reasons.
 */
export const BorrowErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the borrow fails and the network or the protocol doesn't expose enough information to determine the
   * actual cause of the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the account doesn't have enough native tokens to cover the costs of the borrow.
   */
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  /**
   * Thrown when the supplied collateral is not enough to cover the amount to borrow.
   */
  INSUFFICIENT_COLLATERAL: 'INSUFFICIENT_COLLATERAL',
  /**
   * Thrown when the market doesn't have enough liquidity to lend the amount to borrow (e.g., most of the supplied
   * tokens are already borrowed).
   */
  INSUFFICIENT_LIQUIDITY: 'INSUFFICIENT_LIQUIDITY',
  /**
   * Thrown when the borrow exceeds the maximum amount of tokens that the market can currently lend, regardless of its
   * liquidity (e.g., the market has reached its borrow cap).
   */
  MAX_BORROW_AMOUNT_EXCEEDED: 'MAX_BORROW_AMOUNT_EXCEEDED',
  /**
   * Thrown when the protocol doesn't have any market for the token to borrow.
   */
  TOKEN_NOT_SUPPORTED: 'TOKEN_NOT_SUPPORTED',
  /**
   * Thrown when the protocol has a market for the token, but the market doesn't currently allow borrows (e.g., the
   * market is paused or frozen, or borrowing is disabled).
   */
  MARKET_UNAVAILABLE: 'MARKET_UNAVAILABLE',
  /**
   * Thrown when the network doesn't accept the nonce of the borrow's transaction, or any equivalent sequence number
   * (e.g., the nonce has already been used, or is higher than the next expected one).
   */
  INVALID_NONCE: 'INVALID_NONCE',
  /**
   * Thrown when the network or the protocol fails to verify the borrow's signature (e.g., the signature is malformed,
   * or has been produced by the wrong key).
   */
  INVALID_SIGNATURE: 'INVALID_SIGNATURE',
  /**
   * Thrown when the borrow's validity window ends before its execution (e.g., the transaction's deadline has passed).
   */
  EXPIRED: 'EXPIRED',
  /**
   * Thrown when the execution of the borrow's on-chain logic fails (e.g., the account is not allowed to borrow on
   * behalf of the given address).
   */
  REVERT: 'REVERT'
})

/** @typedef {typeof RepayErrorReason[keyof typeof RepayErrorReason]} RepayErrorReason */

/**
 * Enum for repay error reasons.
 */
export const RepayErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the repay fails and the network or the protocol doesn't expose enough information to determine the
   * actual cause of the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the account doesn't have enough native tokens to cover the costs of the repay.
   */
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  /**
   * Thrown when the account's balance of the token to repay is lower than the amount to repay.
   */
  INSUFFICIENT_TOKEN_BALANCE: 'INSUFFICIENT_TOKEN_BALANCE',
  /**
   * Thrown when the amount to repay is higher than the outstanding debt (e.g., there is no debt to repay for the
   * token).
   */
  MAX_REPAY_AMOUNT_EXCEEDED: 'MAX_REPAY_AMOUNT_EXCEEDED',
  /**
   * Thrown when the protocol doesn't have any market for the token to repay.
   */
  TOKEN_NOT_SUPPORTED: 'TOKEN_NOT_SUPPORTED',
  /**
   * Thrown when the protocol has a market for the token, but the market doesn't currently allow repays (e.g., the
   * market is paused).
   */
  MARKET_UNAVAILABLE: 'MARKET_UNAVAILABLE',
  /**
   * Thrown when the network doesn't accept the nonce of the repay's transaction, or any equivalent sequence number
   * (e.g., the nonce has already been used, or is higher than the next expected one).
   */
  INVALID_NONCE: 'INVALID_NONCE',
  /**
   * Thrown when the network or the protocol fails to verify the repay's signature (e.g., the signature is malformed, or
   * has been produced by the wrong key).
   */
  INVALID_SIGNATURE: 'INVALID_SIGNATURE',
  /**
   * Thrown when the repay's validity window ends before its execution (e.g., the transaction's deadline has passed).
   */
  EXPIRED: 'EXPIRED',
  /**
   * Thrown when the execution of the repay's on-chain logic fails (e.g., the protocol is not allowed to spend the
   * tokens to repay).
   */
  REVERT: 'REVERT'
})

/** @typedef {typeof BuyErrorReason[keyof typeof BuyErrorReason]} BuyErrorReason */

/**
 * Enum for buy error reasons.
 */
export const BuyErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the purchase fails and the protocol doesn't expose enough information to determine the actual cause of
   * the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the amount to buy is lower than the minimum currently accepted by the protocol for the given pair of
   * crypto asset and fiat currency.
   */
  MIN_BUY_AMOUNT_NOT_MET: 'MIN_BUY_AMOUNT_NOT_MET',
  /**
   * Thrown when the amount to buy is higher than the maximum currently accepted by the protocol (e.g., the purchase
   * exceeds the limit of the pair, or the user's daily limit).
   */
  MAX_BUY_AMOUNT_EXCEEDED: 'MAX_BUY_AMOUNT_EXCEEDED',
  /**
   * Thrown when the protocol doesn't support the purchase of the crypto asset with the given fiat currency (e.g., the
   * protocol doesn't list one of the two).
   */
  PAIR_NOT_SUPPORTED: 'PAIR_NOT_SUPPORTED',
  /**
   * Thrown when the protocol supports the pair of crypto asset and fiat currency, but doesn't currently allow its
   * purchase (e.g., the crypto asset is temporarily suspended, or there are no offers for the pair).
   */
  PAIR_UNAVAILABLE: 'PAIR_UNAVAILABLE',
  /**
   * Thrown when the protocol doesn't allow the purchase in the user's country or region.
   */
  REGION_NOT_SUPPORTED: 'REGION_NOT_SUPPORTED'
})

/** @typedef {typeof SellErrorReason[keyof typeof SellErrorReason]} SellErrorReason */

/**
 * Enum for sell error reasons.
 */
export const SellErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the sale fails and the protocol doesn't expose enough information to determine the actual cause of the
   * error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the amount to sell is lower than the minimum currently accepted by the protocol for the given pair of
   * crypto asset and fiat currency.
   */
  MIN_SELL_AMOUNT_NOT_MET: 'MIN_SELL_AMOUNT_NOT_MET',
  /**
   * Thrown when the amount to sell is higher than the maximum currently accepted by the protocol (e.g., the sale
   * exceeds the limit of the pair, or the user's daily limit).
   */
  MAX_SELL_AMOUNT_EXCEEDED: 'MAX_SELL_AMOUNT_EXCEEDED',
  /**
   * Thrown when the protocol doesn't support the sale of the crypto asset for the given fiat currency (e.g., the
   * protocol doesn't list one of the two).
   */
  PAIR_NOT_SUPPORTED: 'PAIR_NOT_SUPPORTED',
  /**
   * Thrown when the protocol supports the pair of crypto asset and fiat currency, but doesn't currently allow its sale
   * (e.g., the crypto asset is temporarily suspended, or there are no offers for the pair).
   */
  PAIR_UNAVAILABLE: 'PAIR_UNAVAILABLE',
  /**
   * Thrown when the protocol doesn't allow the sale in the user's country or region.
   */
  REGION_NOT_SUPPORTED: 'REGION_NOT_SUPPORTED'
})

/** @typedef {typeof SwidgeErrorReason[keyof typeof SwidgeErrorReason]} SwidgeErrorReason */

/**
 * Enum for swidge error reasons.
 */
export const SwidgeErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the swidge fails and the network or the protocol doesn't expose enough information to determine the
   * actual cause of the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the account doesn't have enough native tokens to cover the costs of the swidge.
   */
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  /**
   * Thrown when the account's balance of the source token is lower than the amount to spend.
   */
  INSUFFICIENT_TOKEN_BALANCE: 'INSUFFICIENT_TOKEN_BALANCE',
  /**
   * Thrown when the input amount is higher than the max. amount in option in exact-out operations, or the output amount
   * is lower than the min. amount out option in exact-in operations.
   */
  COULD_NOT_MEET_THRESHOLD: 'COULD_NOT_MEET_THRESHOLD',
  /**
   * Thrown when the actual slippage is higher than the slippage option.
   */
  SLIPPAGE_TOO_HIGH: 'SLIPPAGE_TOO_HIGH',
  /**
   * Thrown when the protocol supports the route, but doesn't have enough liquidity to swidge the given amount (e.g.,
   * the price impact exceeds the limit set by the protocol, or the amount exceeds the remaining capacity of the route).
   */
  INSUFFICIENT_LIQUIDITY: 'INSUFFICIENT_LIQUIDITY',
  /**
   * Thrown when the protocol can't find any route between the source and destination tokens, regardless of the amount
   * (e.g., the protocol doesn't list one of the tokens, or doesn't connect the two chains).
   */
  ROUTE_NOT_SUPPORTED: 'ROUTE_NOT_SUPPORTED',
  /**
   * Thrown when the network doesn't accept the nonce of the swidge's transaction, or any equivalent sequence number
   * (e.g., the nonce has already been used, or is higher than the next expected one).
   */
  INVALID_NONCE: 'INVALID_NONCE',
  /**
   * Thrown when the network or the protocol fails to verify the swidge's signature (e.g., the signature is malformed,
   * or has been produced by the wrong key).
   */
  INVALID_SIGNATURE: 'INVALID_SIGNATURE',
  /**
   * Thrown when the swidge's validity window ends before its execution (e.g., the price offered by the protocol is no
   * longer valid, or the transaction's deadline has passed).
   */
  EXPIRED: 'EXPIRED',
  /**
   * Thrown when the execution of the swidge's on-chain logic fails on the source chain (e.g., the protocol is not
   * allowed to spend the source tokens).
   */
  REVERT: 'REVERT'
})

/** @typedef {typeof SdaErrorReason[keyof typeof SdaErrorReason]} SdaErrorReason */

/**
 * Enum for SDA error reasons.
 */
export const SdaErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the operation fails and the protocol doesn't expose enough information to determine the actual cause of
   * the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the amount to deposit is lower than the minimum the protocol currently allows for the route.
   */
  MIN_DEPOSIT_AMOUNT_NOT_MET: 'MIN_DEPOSIT_AMOUNT_NOT_MET',
  /**
   * Thrown when the amount to deposit is higher than the maximum the protocol currently allows for the route.
   */
  MAX_DEPOSIT_AMOUNT_EXCEEDED: 'MAX_DEPOSIT_AMOUNT_EXCEEDED',
  /**
   * Thrown when the protocol can't forward deposits from the source chains to the destination chain, regardless of the
   * amount (e.g., the protocol doesn't support one of the chains, or doesn't list the output token).
   */
  ROUTE_NOT_SUPPORTED: 'ROUTE_NOT_SUPPORTED',
  /**
   * Thrown when the authenticity of the deposit address can't be verified, so no funds should be sent to it (e.g., the
   * address returned by the protocol doesn't match the one derived by the client).
   */
  ADDRESS_VERIFICATION_FAILED: 'ADDRESS_VERIFICATION_FAILED'
})

/**
 * Thrown when an operation requires an account to be set.
 */
export class AccountRequiredError extends WdkError {
  /**
   * Creates a new account required error.
   *
   * @param {string} message - The error's message.
   */
  constructor (message) {
    super(message)

    this.name = 'AccountRequiredError'
  }
}

/**
 * Thrown when an operation requires a read-only account to be set.
 */
export class ReadOnlyAccountRequiredError extends AccountRequiredError {
  /**
   * Creates a new read-only account required error.
   *
   * @param {string} message - The error's message.
   */
  constructor (message) {
    super(message)

    this.name = 'ReadOnlyAccountRequiredError'
  }
}

/**
 * Thrown when a swap fails at the network or protocol level, either because the blockchain or the protocol rejects it,
 * or because its execution fails.
 */
export class SwapError extends WdkError {
  /**
   * Creates a new swap error.
   *
   * @param {string} message - The error's message.
   * @param {SwapErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'SwapError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link SwapErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     *
     * @type {SwapErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}

/**
 * Thrown when a bridge fails at the network or protocol level, either because the blockchain or the protocol rejects
 * it, or because its execution fails.
 */
export class BridgeError extends WdkError {
  /**
   * Creates a new bridge error.
   *
   * @param {string} message - The error's message.
   * @param {BridgeErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'BridgeError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link BridgeErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {BridgeErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}

/**
 * Thrown when a supply fails at the network or protocol level, either because the blockchain or the protocol rejects
 * it, or because its execution fails.
 */
export class SupplyError extends WdkError {
  /**
   * Creates a new supply error.
   *
   * @param {string} message - The error's message.
   * @param {SupplyErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'SupplyError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link SupplyErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {SupplyErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}

/**
 * Thrown when a withdraw fails at the network or protocol level, either because the blockchain or the protocol rejects
 * it, or because its execution fails.
 */
export class WithdrawError extends WdkError {
  /**
   * Creates a new withdraw error.
   *
   * @param {string} message - The error's message.
   * @param {WithdrawErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'WithdrawError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link WithdrawErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {WithdrawErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}

/**
 * Thrown when a borrow fails at the network or protocol level, either because the blockchain or the protocol rejects
 * it, or because its execution fails.
 */
export class BorrowError extends WdkError {
  /**
   * Creates a new borrow error.
   *
   * @param {string} message - The error's message.
   * @param {BorrowErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'BorrowError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link BorrowErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {BorrowErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}

/**
 * Thrown when a repay fails at the network or protocol level, either because the blockchain or the protocol rejects it,
 * or because its execution fails.
 */
export class RepayError extends WdkError {
  /**
   * Creates a new repay error.
   *
   * @param {string} message - The error's message.
   * @param {RepayErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'RepayError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link RepayErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     *
     * @type {RepayErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}

/**
 * Thrown when the protocol rejects a purchase.
 */
export class BuyError extends WdkError {
  /**
   * Creates a new buy error.
   *
   * @param {string} message - The error's message.
   * @param {BuyErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'BuyError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link BuyErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     *
     * @type {BuyErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}

/**
 * Thrown when the protocol rejects a sale.
 */
export class SellError extends WdkError {
  /**
   * Creates a new sell error.
   *
   * @param {string} message - The error's message.
   * @param {SellErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'SellError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link SellErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     *
     * @type {SellErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}

/**
 * Thrown when a swidge fails at the network or protocol level, either because the blockchain or the protocol rejects
 * it, or because its execution fails.
 */
export class SwidgeError extends WdkError {
  /**
   * Creates a new swidge error.
   *
   * @param {string} message - The error's message.
   * @param {SwidgeErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'SwidgeError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link SwidgeErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {SwidgeErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}

/**
 * Thrown when the protocol rejects an operation on a deposit address, or the deposit address can't be verified.
 */
export class SdaError extends WdkError {
  /**
   * Creates a new SDA error.
   *
   * @param {string} message - The error's message.
   * @param {SdaErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'SdaError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link SdaErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     *
     * @type {SdaErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}
