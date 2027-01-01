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

import { IWalletAccountReadOnlyMultisig } from './wallet-account-read-only-multisig.js'

import { NotImplementedError } from './errors.js'

/** @typedef {import('../wallet-account-read-only.js').Transaction} Transaction */
/** @typedef {import('../wallet-account-read-only.js').TransactionResult} TransactionResult */

/** @typedef {import('../wallet-account.js').KeyPair} KeyPair */
/** @typedef {import('../disposable.js').IDisposable} IDisposable */

/** @typedef {import('./wallet-account-read-only-multisig.js').MultisigProposal} MultisigProposal */

/** @typedef {import('./errors.js').AccountNotOwnerError} AccountNotOwnerError */
/** @typedef {import('./errors.js').ConfigurationError} ConfigurationError */
/** @typedef {import('./errors.js').MaximumFeeExceededError} MaximumFeeExceededError */
/** @typedef {import('./errors.js').NetworkError} NetworkError */
/** @typedef {import('./errors.js').NoSuchElementError} NoSuchElementError */
/** @typedef {import('./errors.js').ProviderError} ProviderError */
/** @typedef {import('./errors.js').ProviderErrorReason} ProviderErrorReason */
/** @typedef {import('./errors.js').TimeoutError} TimeoutError */
/** @typedef {import('./errors.js').TransactionError} TransactionError */
/** @typedef {import('./errors.js').TransactionErrorReason} TransactionErrorReason */
/** @typedef {import('./errors.js').ThresholdNotMetError} ThresholdNotMetError */
/** @typedef {import('./errors.js').ValueError} ValueError */

/**
 * @typedef {Object} MultisigTransactionOptions
 * @property {boolean} [autoExecute] - If true, automatically executes the transaction when the approval threshold is met (only takes effect if this signer's approval is the last one required).
 */

/**
 * @typedef {Object} MultisigInteractionResult
 * @property {TransactionResult} [transaction] - The on-chain transaction produced by this call, when the call itself settles on-chain — the execution transaction when a call triggers execution, or, on backends where every proposal/approval is its own on-chain transaction, that call's transaction. Undefined when the call only updates off-chain state. Its presence does not imply the proposal executed; execution is determined solely by `status`.
 */

/**
 * @interface
 * @extends {IDisposable}
 */
export class IWalletAccountMultisig extends IWalletAccountReadOnlyMultisig {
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
   * Returns the signer's address.
   *
   * @returns {Promise<string>} The signer's address.
   */
  async getSignerAddress () {
    throw new NotImplementedError('getSignerAddress()')
  }

  /**
   * Proposes sending a transaction for the other owners to approve. Does not execute on-chain:
   * the returned proposal must be approved up to the threshold and then executed via
   * {@link executeProposal}.
   *
   * @param {Transaction} tx - The transaction.
   * @param {MultisigTransactionOptions} [transactionOptions] - The multisig transaction's options.
   * @returns {Promise<MultisigProposal & MultisigInteractionResult>} The created proposal; its `status` is `'executed'` when `autoExecute` ran to completion, otherwise `'pending'`.
   * @throws {ValueError} If the transaction is not valid.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   account's configuration.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
   * @throws {TransactionError} If `autoExecute` is set, and the transaction fails at the network level, either because the
   *   blockchain rejects it or because its execution fails. See {@link TransactionErrorReason} for the list of possible
   *   reasons.
   * @throws {MaximumFeeExceededError} If `autoExecute` is set, and the costs of the execution exceed the transaction max.
   *   fee option.
   * @throws {AccountNotOwnerError} If the account is not an owner of the multisig wallet.
   */
  async propose (tx, transactionOptions) {
    throw new NotImplementedError('propose(tx, transactionOptions)')
  }

  /**
   * Approves a pending proposal.
   *
   * @param {string} proposalId - The proposal's id.
   * @returns {Promise<MultisigProposal & MultisigInteractionResult>} The multisig proposal.
   * @throws {ValueError} If the proposal's identifier is not a valid id.
   * @throws {NoSuchElementError} If no proposal exists for the given id.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   account's configuration.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
   * @throws {AccountNotOwnerError} If the account is not an owner of the multisig wallet.
   */
  async approveProposal (proposalId) {
    throw new NotImplementedError('approveProposal(proposalId)')
  }

  /**
   * Rejects a pending proposal.
   *
   * @param {string} proposalId - The proposal's id.
   * @returns {Promise<MultisigProposal>} The multisig proposal.
   * @throws {ValueError} If the proposal's identifier is not a valid id.
   * @throws {NoSuchElementError} If no proposal exists for the given id.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   account's configuration.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
   * @throws {AccountNotOwnerError} If the account is not an owner of the multisig wallet.
   */
  async rejectProposal (proposalId) {
    throw new NotImplementedError('rejectProposal(proposalId)')
  }

  /**
   * Submits an approved proposal for on-chain execution.
   *
   * @param {string} proposalId - The proposal's id.
   * @returns {Promise<TransactionResult>} The on-chain transaction's result.
   * @throws {ValueError} If the proposal's identifier is not a valid id.
   * @throws {NoSuchElementError} If no proposal exists for the given id.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   account's configuration.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it, before the transaction reaches the network. See {@link ProviderErrorReason} for the list of
   *   possible reasons.
   * @throws {TransactionError} If the transaction fails at the network level, either because the blockchain rejects it
   *   or because its execution fails. See {@link TransactionErrorReason} for the list of possible reasons.
   * @throws {AccountNotOwnerError} If the account is not an owner of the multisig wallet.
   * @throws {ThresholdNotMetError} If the proposal's threshold has not been met yet.
   * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the transaction max. fee option.
   */
  async executeProposal (proposalId) {
    throw new NotImplementedError('executeProposal(proposalId)')
  }
}
