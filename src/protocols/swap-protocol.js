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

import { NotImplementedError } from './errors.js'

/** @typedef {import('../wallet-account-read-only.js').IWalletAccountReadOnly} IWalletAccountReadOnly */

/** @typedef {import('../wallet-account.js').IWalletAccount} IWalletAccount */

/** @typedef {import('./errors.js').AccountRequiredError} AccountRequiredError */
/** @typedef {import('./errors.js').DisposalError} DisposalError */
/** @typedef {import('./errors.js').InvalidTokenError} InvalidTokenError */
/** @typedef {import('./errors.js').MaximumFeeExceededError} MaximumFeeExceededError */
/** @typedef {import('./errors.js').ReadOnlyAccountRequiredError} ReadOnlyAccountRequiredError */
/** @typedef {import('./errors.js').ProviderError} ProviderError */
/** @typedef {import('./errors.js').ProviderRequiredError} ProviderRequiredError */
/** @typedef {import('./errors.js').SwapError} SwapError */
/** @typedef {import('./errors.js').ValueError} ValueError */

/**
 * @typedef {Object} SwapProtocolConfig
 * @property {number | bigint} [swapMaxFee] - The maximum fee amount for swap operations.
 */

/**
 * @typedef {SwapCommonOptions & (SwapBuyOptions | SwapSellOptions)} SwapOptions
 */

/**
 * The options shared by exact-input and exact-output swaps.
 *
 * @typedef {Object} SwapCommonOptions
 * @property {string} tokenIn - The address of the token to sell.
 * @property {string} tokenOut - The address of the token to buy.
 * @property {string} [to] - The address that will receive the output tokens. If not set, the account itself will receive the funds.
 */

/**
 * The options of an exact-output swap: the amount of output tokens to buy is fixed, and the amount of input tokens
 * spent is bounded by a maximum.
 *
 * @typedef {Object} SwapBuyOptions
 * @property {number | bigint} tokenOutAmount - The amount of output tokens to buy (in base unit).
 * @property {number | bigint} maxAmountIn - The maximum acceptable amount of input tokens to spend (in base unit).
 * @property {never} [tokenInAmount] - Not applicable for exact-output swaps.
 * @property {never} [minAmountOut] - Not applicable for exact-output swaps.
 */

/**
 * The options of an exact-input swap: the amount of input tokens to sell is fixed, and the amount of output tokens
 * received can be bounded by a minimum.
 *
 * @typedef {Object} SwapSellOptions
 * @property {number | bigint} tokenInAmount - The amount of input tokens to sell (in base unit).
 * @property {number | bigint} [minAmountOut] - The minimum acceptable amount of output tokens to receive (in base unit).
 * @property {never} [tokenOutAmount] - Not applicable for exact-input swaps.
 * @property {never} [maxAmountIn] - Not applicable for exact-input swaps.
 */

/**
 * @typedef {Object} SwapResult
 * @property {string} hash - The hash of the swap operation.
 * @property {bigint} fee - The gas cost.
 * @property {bigint} tokenInAmount - The amount of input tokens sold.
 * @property {bigint} tokenOutAmount - The amount of output tokens bought.
 */

/** @interface */
export class ISwapOperations {
  /**
   * Swaps a pair of tokens.
   *
   * @param {SwapOptions} options - The swap's options.
   * @returns {Promise<SwapResult>} The swap's result.
   * @throws {AccountRequiredError} If the protocol requires a full account to perform a swap.
   * @throws {DisposalError} If the account has been disposed.
   * @throws {ValueError} If the swap options are not valid.
   * @throws {InvalidTokenError} If the input or output tokens are not valid ERC 20 token's addresses.
   * @throws {ProviderRequiredError} If the method requires a provider.
   * @throws {ProviderError} If the provider fails to perform the swap.
   * @throws {SwapError} If the swap fails with an error.
   * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the swap max. fee option.
   */
  async swap (options) {
    throw new NotImplementedError('swap(options)')
  }

  /**
   * Quotes the costs of a swap operation.
   *
   * @param {SwapOptions} options - The swap's options.
   * @returns {Promise<Omit<SwapResult, 'hash'>>} The swap's quotes.
   * @throws {ReadOnlyAccountRequiredError} If the protocol requires a read-only or full account to quote the costs of a swap.
   * @throws {ValueError} If the swap options are not valid.
   * @throws {InvalidTokenError} If the input or output tokens are not valid ERC 20 token's addresses.
   * @throws {ProviderRequiredError} If the method requires a provider.
   * @throws {ProviderError} If the provider fails to estimate the costs of the swap.
   * @throws {SwapError} If the swap fails with an error.
   */
  async quoteSwap (options) {
    throw new NotImplementedError('quoteSwap(options)')
  }
}

/** @interface */
export class ISwapProtocol extends ISwapOperations {
  /**
   * The protocol's type.
   *
   * @type {'swap'}
   */
  get protocolType () {
    throw new NotImplementedError('protocolType')
  }
}

/**
 * @abstract
 * @implements {ISwapProtocol}
 */
export default class SwapProtocol {
  /**
   * Creates a new swap protocol.
   *
   * @overload
   * @param {IWalletAccount} account - The wallet account to use to interact with the protocol.
   * @param {SwapProtocolConfig} [config] - The swap protocol configuration.
   */

  /**
   * Creates a new read-only swap protocol.
   *
   * @overload
   * @param {IWalletAccountReadOnly} account - The wallet account to use to interact with the protocol.
   * @param {SwapProtocolConfig} [config] - The swap protocol configuration.
   */
  constructor (account, config = {}) {
    /**
     * The wallet account to use to interact with the protocol.
     *
     * @protected
     * @type {IWalletAccountReadOnly | IWalletAccount}
     */
    this._account = account

    /**
     * The swap protocol configuration.
     *
     * @protected
     * @type {SwapProtocolConfig}
     */
    this._config = config
  }

  /**
   * The protocol's type.
   *
   * @type {'swap'}
   */
  get protocolType () {
    return 'swap'
  }

  /**
   * Swaps a pair of tokens.
   *
   * @abstract
   * @param {SwapOptions} options - The swap's options.
   * @returns {Promise<SwapResult>} The swap's result.
   * @throws {AccountRequiredError} If the protocol requires a full account to perform a swap.
   * @throws {DisposalError} If the account has been disposed.
   * @throws {ValueError} If the swap options are not valid.
   * @throws {InvalidTokenError} If the input or output tokens are not valid ERC 20 token's addresses.
   * @throws {ProviderRequiredError} If the method requires a provider.
   * @throws {ProviderError} If the provider fails to perform the swap.
   * @throws {SwapError} If the swap fails with an error.
   * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the swap max. fee option.
   */
  async swap (options) {
    throw new NotImplementedError('swap(options)')
  }

  /**
   * Quotes the costs of a swap operation.
   *
   * @abstract
   * @param {SwapOptions} options - The swap's options.
   * @returns {Promise<Omit<SwapResult, 'hash'>>} The swap's quotes.
   * @throws {ValueError} If the swap options are not valid.
   * @throws {InvalidTokenError} If the input or output tokens are not valid ERC 20 token's addresses.
   * @throws {ProviderRequiredError} If the method requires a provider.
   * @throws {ProviderError} If the provider fails to estimate the costs of the swap.
   * @throws {SwapError} If the swap fails with an error.
   */
  async quoteSwap (options) {
    throw new NotImplementedError('quoteSwap(options)')
  }
}
