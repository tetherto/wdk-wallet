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

/** @typedef {import('./errors.js').ConfigurationError} ConfigurationError */
/** @typedef {import('./errors.js').NetworkError} NetworkError */
/** @typedef {import('./errors.js').ProviderError} ProviderError */
/** @typedef {import('./errors.js').ProviderErrorReason} ProviderErrorReason */
/** @typedef {import('./errors.js').TimeoutError} TimeoutError */
/** @typedef {import('./errors.js').ValueError} ValueError */

/**
 * @typedef {Object} MultisigMessageProposal
 * @property {string} messageId - The message's hash.
 * @property {string} message - The original message.
 * @property {number} confirmations - The current number of confirmations.
 * @property {number} threshold - The minimum amount of confirmations to sign the message.
 * @property {string | null} combinedSignature - The final combined signature when the threshold is met.
 */

/**
 * Adds the read-only message-signing queries to a multisig wallet.
 *
 * @interface
 */
export class IMultisigMessageSigningReadOnly {
  /**
   * Returns a list of message proposals by their hashes.
   *
   * @param {string[]} messageIds - The list of message's hashes.
   * @returns {Promise<Record<string, MultisigMessageProposal | null>>} For each message hash, the message details or
   *   null if the message has not been found.
   * @throws {ValueError} If the list of message's identifiers contains an invalid id.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   account's configuration.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
   */
  async getMessageProposals (messageIds) {
    throw new NotImplementedError('getMessageProposals(messageIds)')
  }

  /**
   * Returns a message proposal by its identifier.
   *
   * @param {string} messageId - The message's hash.
   * @returns {Promise<MultisigMessageProposal | null>} The message details, or null if it has not been found.
   * @throws {ValueError} If the message's identifier is not a valid id.
   * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
   *   account's configuration.
   * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
   * @throws {TimeoutError} If the operation fails due to a client-side timeout.
   * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
   *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
   */
  async getMessageProposal (messageId) {
    throw new NotImplementedError('getMessageProposal(messageId)')
  }
}
