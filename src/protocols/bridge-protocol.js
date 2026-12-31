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
/** @typedef {import('./errors.js').ConfigurationError} ConfigurationError */
/** @typedef {import('./errors.js').DisposalError} DisposalError */
/** @typedef {import('./errors.js').BridgeError} BridgeError */
/** @typedef {import('./errors.js').BridgeErrorReason} BridgeErrorReason */
/** @typedef {import('./errors.js').InvalidTokenError} InvalidTokenError */
/** @typedef {import('./errors.js').MaximumFeeExceededError} MaximumFeeExceededError */
/** @typedef {import('./errors.js').NetworkError} NetworkError */
/** @typedef {import('./errors.js').ReadOnlyAccountRequiredError} ReadOnlyAccountRequiredError */
/** @typedef {import('./errors.js').ProviderError} ProviderError */
/** @typedef {import('./errors.js').ProviderErrorReason} ProviderErrorReason */
/** @typedef {import('./errors.js').TimeoutError} TimeoutError */
/** @typedef {import('./errors.js').ValueError} ValueError */

/**
 * @typedef {Object} BridgeProtocolConfig
 * @property {number | bigint} [bridgeMaxFee] - The maximum fee amount for bridge operations.
 */

/**
 * @typedef {Object} BridgeOptions
 * @property {string} toChain - The identifier of the destination blockchain (e.g., "arbitrum").
 * @property {string} recipient - The address of the recipient.
 * @property {string} fromToken - The address of the token to bridge.
 * @property {number | bigint} fromTokenAmount - The amount of tokens to bridge to the destination chain (in base unit).
 */

/**
 * @typedef {Object} BridgeResult
 * @property {string} hash - The hash of the bridge operation.
 * @property {bigint} fee - The gas cost.
 * @property {bigint} bridgeFee - The amount of native tokens paid to the bridge protocol.
 */

/** @interface */
export class IBridgeOperations {
  /**
   * Bridges a token to a different blockchain.
   *
   * @param {BridgeOptions} options - The bridge's options.
   * @returns {Promise<BridgeResult>} The bridge's result.
   * @throws {AccountRequiredError} If the protocol requires a full account to perform a bridge.
   * @throws {DisposalError} If the account has been disposed.
   * @throws {ValueError} If the bridge options are not valid.
   * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   configuration of the protocol or the account bound to it.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it, before the bridge reaches the network. See {@link ProviderErrorReason} for the list of possible
   *   reasons.
   * @throws {BridgeError} If the bridge fails at the network or protocol level, either because the blockchain or the
   *   protocol rejects it or because its execution fails. See {@link BridgeErrorReason} for the list of possible
   *   reasons.
   * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the bridge max. fee option.
   */
  async bridge (options) {
    throw new NotImplementedError('bridge(options)')
  }

  /**
   * Quotes the costs of a bridge operation.
   *
   * @param {BridgeOptions} options - The bridge's options.
   * @returns {Promise<Omit<BridgeResult, 'hash'>>} The bridge's quotes.
   * @throws {ReadOnlyAccountRequiredError} If the protocol requires a read-only or full account to quote the costs of a bridge.
   * @throws {ValueError} If the bridge options are not valid.
   * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   configuration of the protocol or the account bound to it.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
   * @throws {BridgeError} If the bridge would fail at the network or protocol level, either because the blockchain or
   *   the protocol would reject it or because its execution would fail. See {@link BridgeErrorReason} for the list of
   *   possible reasons.
   */
  async quoteBridge (options) {
    throw new NotImplementedError('quoteBridge(options)')
  }
}

/** @interface */
export class IBridgeProtocol extends IBridgeOperations {
  /**
   * The protocol's type.
   *
   * @type {'bridge'}
   */
  get protocolType () {
    throw new NotImplementedError('protocolType')
  }
}

/**
 * @abstract
 * @implements {IBridgeProtocol}
 */
export default class BridgeProtocol {
  /**
   * Creates a new bridge protocol.
   *
   * @overload
   * @param {IWalletAccount} account - The wallet account to use to interact with the protocol.
   * @param {BridgeProtocolConfig} [config] - The bridge protocol configuration.
   */

  /**
   * Creates a new read-only bridge protocol.
   *
   * @overload
   * @param {IWalletAccountReadOnly} account - The wallet account to use to interact with the protocol.
   * @param {BridgeProtocolConfig} [config] - The bridge protocol configuration.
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
     * The bridge protocol configuration.
     *
     * @protected
     * @type {BridgeProtocolConfig}
     */
    this._config = config
  }

  /**
   * The protocol's type.
   *
   * @type {'bridge'}
   */
  get protocolType () {
    return 'bridge'
  }

  /**
   * Bridges a token to a different blockchain.
   *
   * @abstract
   * @param {BridgeOptions} options - The bridge's options.
   * @returns {Promise<BridgeResult>} The bridge's result.
   * @throws {AccountRequiredError} If the protocol requires a full account to perform a bridge.
   * @throws {DisposalError} If the account has been disposed.
   * @throws {ValueError} If the bridge options are not valid.
   * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   configuration of the protocol or the account bound to it.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it, before the bridge reaches the network. See {@link ProviderErrorReason} for the list of possible
   *   reasons.
   * @throws {BridgeError} If the bridge fails at the network or protocol level, either because the blockchain or the
   *   protocol rejects it or because its execution fails. See {@link BridgeErrorReason} for the list of possible
   *   reasons.
   * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the bridge max. fee option.
   */
  async bridge (options) {
    throw new NotImplementedError('bridge(options)')
  }

  /**
   * Quotes the costs of a bridge operation.
   *
   * @abstract
   * @param {BridgeOptions} options - The bridge's options.
   * @returns {Promise<Omit<BridgeResult, 'hash'>>} The bridge's quotes.
   * @throws {ValueError} If the bridge options are not valid.
   * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   configuration of the protocol or the account bound to it.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
   * @throws {BridgeError} If the bridge would fail at the network or protocol level, either because the blockchain or
   *   the protocol would reject it or because its execution would fail. See {@link BridgeErrorReason} for the list of
   *   possible reasons.
   */
  async quoteBridge (options) {
    throw new NotImplementedError('quoteBridge(options)')
  }
}
