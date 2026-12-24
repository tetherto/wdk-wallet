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

import { IDisposable } from './disposable.js'

/** @typedef {import('./wallet-account.js').KeyPair} KeyPair */
/** @typedef {import('./errors.js').DisposalError} DisposalError */
/** @typedef {import('./errors.js').UnsupportedOperationError} UnsupportedOperationError */
/** @typedef {import('./errors.js').UserRejectedError} UserRejectedError */
/** @typedef {import('./errors.js').ValueError} ValueError */

/**
 * A minimal, cross-chain signer interface.
 *
 * @interface
 */
export class ISigner extends IDisposable {
  /**
   * Whether the signer supports account derivation via {@link derive}.
   *
   * @type {boolean}
   */
  get isDerivable () {
    throw new NotImplementedError('isDerivable')
  }

  /**
   * The signer's key pair, or null if the signer does not allow retrieving
   * key material (e.g. hardware signers).
   *
   * @type {KeyPair | null}
   */
  get keyPair () {
    throw new NotImplementedError('keyPair')
  }

  /**
   * The BIP 0032 derivation path, or null if the signer is not bound to a derivation position
   * (e.g. private-key signers).
   *
   * @type {string | null}
   */
  get path () {
    throw new NotImplementedError('path')
  }

  /**
   * Derive a child signer using a relative path (e.g., "0'/0/0").
   *
   * @param {string} path - The relative derivation path.
   * @returns {Promise<ISigner>} The derived signer.
   * @throws {UnsupportedOperationError} If the signer does not support account derivation.
   * @throws {ValueError} If the path is not valid.
   * @throws {DisposalError} If the signer has been disposed.
   */
  async derive (path) {
    throw new NotImplementedError('derive(path)')
  }

  /**
   * Returns the signer's address.
   *
   * @returns {Promise<string>} The address.
   */
  async getAddress () {
    throw new NotImplementedError('getAddress()')
  }

  /**
   * Signs a message.
   *
   * @param {string} message - The message to sign.
   * @returns {Promise<string>} The message's signature.
   * @throws {UserRejectedError} If the person behind the signer declines to sign.
   * @throws {DisposalError} If the signer has been disposed.
   */
  async sign (message) {
    throw new NotImplementedError('sign(message)')
  }
}
