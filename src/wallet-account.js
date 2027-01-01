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

/** @typedef {import('./wallet-account-read-only.js').IWalletAccountReadOnly} IWalletAccountReadOnly */
/** @typedef {import('./wallet-account-read-only.js').Transaction} Transaction */
/** @typedef {import('./wallet-account-read-only.js').TransactionResult} TransactionResult */

/** @typedef {import('./wallet-account-read-only.js').TransferOptions} TransferOptions */
/** @typedef {import('./wallet-account-read-only.js').TransferResult} TransferResult */

/** @typedef {import('./errors.js').ConfigurationError} ConfigurationError */
/** @typedef {import('./errors.js').DisposalError} DisposalError */
/** @typedef {import('./errors.js').InvalidTokenError} InvalidTokenError */
/** @typedef {import('./errors.js').MaximumFeeExceededError} MaximumFeeExceededError */
/** @typedef {import('./errors.js').NetworkError} NetworkError */
/** @typedef {import('./errors.js').ProviderError} ProviderError */
/** @typedef {import('./errors.js').ProviderErrorReason} ProviderErrorReason */
/** @typedef {import('./errors.js').TimeoutError} TimeoutError */
/** @typedef {import('./errors.js').TransactionError} TransactionError */
/** @typedef {import('./errors.js').TransactionErrorReason} TransactionErrorReason */
/** @typedef {import('./errors.js').TransferError} TransferError */
/** @typedef {import('./errors.js').TransferErrorReason} TransferErrorReason */
/** @typedef {import('./errors.js').UnsupportedOperationError} UnsupportedOperationError */
/** @typedef {import('./errors.js').ValueError} ValueError */

/**
 * @typedef {Object} KeyPair
 * @property {Uint8Array} publicKey - The public key.
 * @property {Uint8Array | null} privateKey - The private key (null if the signer exposes none or has been disposed).
 */

/** @typedef {import('./disposable.js').IDisposable} IDisposable */

/**
 * @interface
 * @extends {IWalletAccountReadOnly}
 * @extends {IDisposable}
 * @template [TSignedTransaction=unknown]
 */
export class IWalletAccount {
  /**
   * The derivation path of this account (see [BIP-44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)),
   * or null if the account's signer is not bound to a BIP-44 position (e.g. private-key signers).
   *
   * @type {string | null}
   */
  get path () {
    throw new NotImplementedError('path')
  }

  /**
   * The account's key pair, or null if the account's signer does not allow
   * retrieving key material (e.g. hardware signers).
   *
   * @type {KeyPair | null}
   */
  get keyPair () {
    throw new NotImplementedError('keyPair')
  }

  /**
   * Signs a message.
   *
   * @param {string} message - The message to sign.
   * @returns {Promise<string>} The message's signature.
   * @throws {DisposalError} If the account has been disposed.
   */
  async sign (message) {
    throw new NotImplementedError('sign(message)')
  }

  /**
   * Signs a transaction.
   *
   * @param {Transaction} tx - The transaction to sign.
   * @returns {Promise<TSignedTransaction>} The signed transaction.
   * @throws {ValueError} If the transaction is not valid.
   * @throws {UnsupportedOperationError} If the wallet account class doesn't support arbitrary transactions.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   account's configuration.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
   * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the transaction max. fee option.
   * @throws {DisposalError} If the account has been disposed.
   */
  async signTransaction (tx) {
    throw new NotImplementedError('signTransaction(tx)')
  }

  /**
   * Verifies a message's signature.
   *
   * @param {string} message - The original message.
   * @param {string} signature - The signature to verify.
   * @returns {Promise<boolean>} True if the signature is valid.
   */
  async verify (message, signature) {
    throw new NotImplementedError('verify(message, signature)')
  }

  /**
   * Sends a transaction.
   *
   * @param {Transaction | TSignedTransaction} tx - The transaction.
   * @returns {Promise<TransactionResult>} The transaction's result.
   * @throws {ValueError} If the transaction is not valid.
   * @throws {UnsupportedOperationError} If the wallet account class doesn't support arbitrary transactions.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   account's configuration.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it, before the transaction reaches the network. See {@link ProviderErrorReason} for the list of
   *   possible reasons.
   * @throws {TransactionError} If the transaction fails at the network level, either because the blockchain rejects it
   *   or because its execution fails. See {@link TransactionErrorReason} for the list of possible reasons.
   * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the transaction max. fee option.
   * @throws {DisposalError} If the account has been disposed.
   */
  async sendTransaction (tx) {
    throw new NotImplementedError('sendTransaction(tx)')
  }

  /**
   * Quotes the costs of a send transaction operation.
   *
   * @param {Transaction | TSignedTransaction} tx - The transaction.
   * @returns {Promise<Omit<TransactionResult, 'hash'>>} The transaction's quotes.
   * @throws {ValueError} If the transaction is not valid.
   * @throws {UnsupportedOperationError} If the wallet account class doesn't support arbitrary transactions.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   account's configuration.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
   * @throws {TransactionError} If the transaction would fail at the network level, either because the blockchain would
   *   reject it or because its execution would fail. See {@link TransactionErrorReason} for the list of possible
   *   reasons.
   */
  async quoteSendTransaction (tx) {
    throw new NotImplementedError('quoteSendTransaction(tx)')
  }

  /**
   * Transfers a token to another address.
   *
   * @param {TransferOptions} options - The transfer's options.
   * @returns {Promise<TransferResult>} The transfer's result.
   * @throws {ValueError} If the transfer options are not valid.
   * @throws {UnsupportedOperationError} If the wallet account class doesn't support token transfers.
   * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   account's configuration.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it, before the transfer reaches the network. See {@link ProviderErrorReason} for the list of possible
   *   reasons.
   * @throws {TransferError} If the transfer fails at the network level, either because the blockchain rejects it or
   *   because its execution fails. See {@link TransferErrorReason} for the list of possible reasons.
   * @throws {MaximumFeeExceededError} If the costs of the transfer exceed the transfer max. fee option.
   * @throws {DisposalError} If the account has been disposed.
   */
  async transfer (options) {
    throw new NotImplementedError('transfer(options)')
  }

  /**
   * Returns a read-only copy of the account.
   *
   * @returns {Promise<IWalletAccountReadOnly>} The read-only account.
   */
  async toReadOnlyAccount () {
    throw new NotImplementedError('toReadOnlyAccount()')
  }
}
