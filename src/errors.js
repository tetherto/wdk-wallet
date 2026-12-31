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

/** @typedef {string} ModuleId */

/** @typedef {string} Reason */

/**
 * A custom reason should always begin with the name of the module that defines it, followed by a colon separator and
 * a unique, meaningful identifier. Preferably, the entire string should be in constant case, e.g.,
 * `PACKAGE_NAME:CUSTOM_REASON_IDENTIFIER`.
 *
 * @typedef {`${ModuleId}:${Reason}`} CustomReason
 */

/**
 * @typedef {Object} ProviderErrorOptions
 * @property {ProviderErrorReason | CustomReason} reason - The error's reason. It can be either one of the common
 *   reasons found in {@link ProviderErrorReason}, or if no common reason fits the exception, a custom reason defined by
 *   the implementation itself (see {@link CustomReason}).
 */

/**
 * @typedef {Object} TransactionErrorOptions
 * @property {TransactionErrorReason | CustomReason} reason - The error's reason. It can be either one of the common
 *   reasons found in {@link TransactionErrorReason}, or if no common reason fits the exception, a custom reason defined
 *   by the implementation itself (see {@link CustomReason}).
 * @property {string} [hash] - The transaction's hash, if the error occurred after the transaction may have been broadcast.
 */

/**
 * @typedef {Object} TransferErrorOptions
 * @property {TransferErrorReason | CustomReason} reason - The error's reason. It can be either one of the common
 *   reasons found in {@link TransferErrorReason}, or if no common reason fits the exception, a custom reason defined by
 *   the implementation itself (see {@link CustomReason}).
 * @property {string} [hash] - The transaction's hash, if the error occurred after the transaction may have been broadcast.
 */

/** @typedef {typeof ProviderErrorReason[keyof typeof ProviderErrorReason]} ProviderErrorReason */

/**
 * Enum for provider error reasons.
 */
export const ProviderErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the request fails and the provider doesn't expose enough information to determine the actual cause of
   * the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the provider can't authenticate the client (e.g., the api key is missing, invalid or expired, or the
   * provider replies with a 401 http status code).
   */
  UNAUTHORIZED: 'UNAUTHORIZED',
  /**
   * Thrown when the provider denies the client access to the requested resource or operation (e.g., the api key's plan
   * doesn't include the rpc method, or the provider replies with a 403 http status code).
   */
  FORBIDDEN: 'FORBIDDEN',
  /**
   * Thrown when the request fails due to a server-side timeout (e.g., the provider replies with a 408 http status
   * code).
   */
  REQUEST_TIMEOUT: 'REQUEST_TIMEOUT',
  /**
   * Thrown when the provider refuses a request because the client has exceeded its rate limit or usage quota (e.g., the
   * provider replies with a 429 http status code).
   */
  TOO_MANY_REQUESTS: 'TOO_MANY_REQUESTS',
  /**
   * Thrown when the provider fails to process a request because of an unexpected error on its side (e.g., the provider
   * replies with a 500 http status code).
   */
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  /**
   * Thrown when the provider is reachable, but temporarily unable to serve requests (e.g., the node is overloaded,
   * under maintenance or still syncing, or the provider replies with a 503 http status code).
   */
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE'
})

/** @typedef {typeof TransactionErrorReason[keyof typeof TransactionErrorReason]} TransactionErrorReason */

/**
 * Enum for transaction error reasons.
 */
export const TransactionErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the transaction fails and the network doesn't expose enough information to determine the actual cause
   * of the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the account doesn't have enough native tokens to cover the costs of the transaction, including both
   * value and fees.
   */
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  /**
   * Thrown when the network doesn't accept the transaction's nonce, or any equivalent sequence number (e.g., the nonce
   * has already been used, or is higher than the next expected one).
   */
  INVALID_NONCE: 'INVALID_NONCE',
  /**
   * Thrown when the network fails to verify the transaction's signature (e.g., the signature is malformed, or has been
   * produced by the wrong key).
   */
  INVALID_SIGNATURE: 'INVALID_SIGNATURE',
  /**
   * Thrown when the transaction's validity window ends before the network includes it in a block (e.g., its expiration
   * time has passed, or it references a block that is too old).
   */
  EXPIRED: 'EXPIRED',
  /**
   * Thrown when the execution of the transaction's on-chain logic fails (e.g., a smart contract call hits a failed
   * require).
   */
  REVERT: 'REVERT'
})

/** @typedef {typeof TransferErrorReason[keyof typeof TransferErrorReason]} TransferErrorReason */

/**
 * Enum for transfer error reasons.
 */
export const TransferErrorReason = /** @type {const} */ ({
  /**
   * Thrown when the transfer fails and the network doesn't expose enough information to determine the actual cause of
   * the error.
   */
  UNKNOWN: 'UNKNOWN',
  /**
   * Thrown when the account doesn't have enough native tokens to cover the costs of the transfer.
   */
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  /**
   * Thrown when the account's balance of the token to transfer is lower than the amount to send.
   */
  INSUFFICIENT_TOKEN_BALANCE: 'INSUFFICIENT_TOKEN_BALANCE',
  /**
   * Thrown when the network doesn't accept the transfer's nonce, or any equivalent sequence number (e.g., the nonce has
   * already been used, or is higher than the next expected one).
   */
  INVALID_NONCE: 'INVALID_NONCE',
  /**
   * Thrown when the network fails to verify the transfer's signature (e.g., the signature is malformed, or has been
   * produced by the wrong key).
   */
  INVALID_SIGNATURE: 'INVALID_SIGNATURE',
  /**
   * Thrown when the transfer's validity window ends before the network includes it in a block (e.g., its expiration
   * time has passed, or it references a block that is too old).
   */
  EXPIRED: 'EXPIRED',
  /**
   * Thrown when the execution of the transfer's on-chain logic fails (e.g., the token contract is paused).
   */
  REVERT: 'REVERT'
})

/**
 * Super-class for errors thrown by wallet development kit's wallet and protocol modules.
 */
export class WdkError extends Error {
  /**
   * Creates a new wallet development kit error.
   *
   * @param {string} message - The error's message.
   * @param {ErrorOptions} [options] - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'WdkError'
  }
}

/**
 * Thrown when an abstract method is lacking implementation in the sub-class.
 */
export class NotImplementedError extends WdkError {
  /**
   * Creates a new not implemented error.
   *
   * @param {string} methodName - The method's name.
   */
  constructor (methodName) {
    super(`Method '${methodName}' is not implemented.`)

    this.name = 'NotImplementedError'
  }
}

/**
 * Thrown when an assertion fails.
 */
export class AssertionError extends WdkError {
  /**
   * Creates a new assertion error.
   *
   * @param {string} message - The error's message.
   */
  constructor (message) {
    super(message)

    this.name = 'AssertionError'
  }
}

/**
 * Thrown when an operation is not supported in the implementation of an interface or abstract class.
 */
export class UnsupportedOperationError extends WdkError {
  /**
   * Creates a new unsupported operation error.
   *
   * @param {string} method - The method's name.
   */
  constructor (method) {
    super(`Method '${method}' is not supported.`)

    this.name = 'UnsupportedOperationError'
  }
}

/**
 * Thrown when a method's argument holds an invalid value.
 */
export class ValueError extends WdkError {
  /**
   * Creates a new value error.
   *
   * @param {string} message - The error's message.
   * @param {ErrorOptions} [options] - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'ValueError'
  }
}

/**
 * Thrown when no element is found for the given identifier.
 */
export class NoSuchElementError extends WdkError {
  /**
   * Creates a new no such element error.
   *
   * @param {string} message - The error's message.
   * @param {ErrorOptions} [options] - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'NoSuchElementError'
  }
}

/**
 * Thrown when an operation rejects to use the given signer.
 */
export class InvalidSignerError extends WdkError {
  /**
   * Creates a new invalid signer error.
   *
   * @param {string} message - The error's message.
   * @param {ErrorOptions} [options] - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'InvalidSignerError'
  }
}

/**
 * Thrown when an address doesn't match an existing token.
 */
export class InvalidTokenError extends WdkError {
  /**
   * Creates a new invalid token error.
   *
   * @param {string} message - The error's message.
   * @param {ErrorOptions} [options] - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'InvalidTokenError'
  }
}

/**
 * Thrown when an operation requires a setting that is either missing from or invalid in the configuration of the wallet
 * manager, account or protocol.
 */
export class ConfigurationError extends WdkError {
  /**
   * Creates a new configuration error.
   *
   * @param {string} message - The error's message.
   * @param {ErrorOptions} [options] - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'ConfigurationError'
  }
}

/**
 * Thrown when an operation requires a provider.
 */
export class ProviderRequiredError extends ConfigurationError {
  /**
   * Creates a new provider required error.
   *
   * @param {string} message - The error's message.
   */
  constructor (message) {
    super(message)

    this.name = 'ProviderRequiredError'
  }
}

/**
 * Thrown when a connection error occurs during the interaction with an external service. If a non-idempotent operation
 * throws a network error, clients should always verify that the request didn't actually reach the service before
 * retrying.
 */
export class NetworkError extends WdkError {
  /**
   * Creates a new network error.
   *
   * @param {string} message - The error's message.
   * @param {ErrorOptions} [options] - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'NetworkError'
  }
}

/**
 * Thrown when an error occurs while sending a request to a provider, or the provider itself fails to handle it, before
 * any transaction reaches the network.
 */
export class ProviderError extends WdkError {
  /**
   * Creates a new provider error.
   *
   * @param {string} message - The error's message.
   * @param {ProviderErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'ProviderError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link ProviderErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {ProviderErrorReason | CustomReason}
     */
    this.reason = options.reason
  }
}

/**
 * Thrown when a transaction fails at the network level, either because the blockchain rejects it, or because its
 * execution fails.
 */
export class TransactionError extends WdkError {
  /**
   * Creates a new transaction error.
   *
   * @param {string} message - The error's message.
   * @param {TransactionErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'TransactionError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link TransactionErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {TransactionErrorReason | CustomReason}
     */
    this.reason = options.reason

    /**
     * The transaction's hash, if the error occurred after the transaction may have been broadcast.
     * When set, the transaction may still be executed: check it before sending it again.
     *
     * @type {string | undefined}
     */
    this.hash = options.hash
  }
}

/**
 * Thrown when a transfer fails at the network level, either because the blockchain rejects it, or because its execution
 * fails.
 */
export class TransferError extends WdkError {
  /**
   * Creates a new transfer error.
   *
   * @param {string} message - The error's message.
   * @param {TransferErrorOptions & ErrorOptions} options - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'TransferError'

    /**
     * The error's reason. It can be either one of the common reasons found in {@link TransferErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {TransferErrorReason | CustomReason}
     */
    this.reason = options.reason

    /**
     * The transaction's hash, if the error occurred after the transaction may have been broadcast.
     * When set, the transaction may still be executed: check it before sending it again.
     *
     * @type {string | undefined}
     */
    this.hash = options.hash
  }
}

/**
 * Thrown when an operation exceeds its maximum fee threshold.
 */
export class MaximumFeeExceededError extends WdkError {
  /**
   * Creates a new maximum fee exceeded error.
   *
   * @param {string} message - The error's message.
   * @param {ErrorOptions} [options] - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'MaximumFeeExceededError'
  }
}

/**
 * Thrown when a request to an external service fails due to a client-side timeout. If a non-idempotent operation throws
 * a timeout error, clients should always verify that the request didn't actually reach the service before retrying.
 */
export class TimeoutError extends WdkError {
  /**
   * Create a new timeout error.
   *
   * @param {string} message - The error's message.
   * @param {ErrorOptions} [options] - The error's options.
   */
  constructor (message, options) {
    super(message, options)

    this.name = 'TimeoutError'
  }
}

/**
 * Thrown when an operation is attempted on an object that has been disposed.
 */
export class DisposalError extends WdkError {
  /**
   * Creates a new disposal error.
   *
   * @param {string} message - The error's message.
   */
  constructor (message) {
    super(message)

    this.name = 'DisposalError'
  }
}
