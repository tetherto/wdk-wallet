/**
 * Enum for provider error reasons.
 */
export type ProviderErrorReason = string;
export namespace ProviderErrorReason {
    let NETWORK_ERROR: string;
    let UNAUTHORIZED: string;
    let FORBIDDEN: string;
    let REQUEST_TIMEOUT: string;
    let INTERNAL_SERVER_ERROR: string;
}
/**
 * Enum for transaction error reasons.
 */
export type TransactionErrorReason = string;
export namespace TransactionErrorReason {
    let INSUFFICIENT_BALANCE: string;
}
/**
 * Enum for transfer error reasons.
 */
export type TransferErrorReason = string;
export namespace TransferErrorReason {
    let INSUFFICIENT_BALANCE_1: string;
    export { INSUFFICIENT_BALANCE_1 as INSUFFICIENT_BALANCE };
    export let INSUFFICIENT_TOKEN_BALANCE: string;
}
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
    constructor(message: string, options?: ErrorOptions);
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
    constructor(methodName: string);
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
    constructor(message: string);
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
    constructor(method: string);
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
    constructor(message: string, options?: ErrorOptions);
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
    constructor(message: string, options?: ErrorOptions);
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
    constructor(message: string, options?: ErrorOptions);
}
/**
 * Thrown when the person behind a signer declines to sign.
 */
export class UserRejectedError extends WdkError {
    /**
     * Creates a new user rejected error.
     *
     * @param {string} message - The error's message.
     * @param {ErrorOptions} [options] - The error's options.
     */
    constructor(message: string, options?: ErrorOptions);
}
/**
 * Thrown when an address doesn't match an existing token.
 */
export class InvalidTokenError extends WdkError {
    /**
     * Creates a new invalid token error.
     *
     * @param {string} message - The error's message.
     * @param {ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: ErrorOptions);
}
/**
 * Thrown when an operation requires a provider.
 */
export class ProviderRequiredError extends WdkError {
    /**
     * Creates a new provider required error.
     *
     * @param {string} message - The error's message.
     */
    constructor(message: string);
}
/**
 * Thrown when a provider fails to perform an operation.
 */
export class ProviderError extends WdkError {
    /**
     * Creates a new provider error.
     *
     * @param {string} message - The error's message.
     * @param {ProviderErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: ProviderErrorOptions & ErrorOptions);
    /**
     * The error's reason.
     *
     * @type {string}
     */
    reason: string;
}
/**
 * Thrown when a transaction fails with an error.
 */
export class TransactionError extends WdkError {
    /**
     * Creates a new transaction error.
     *
     * @param {string} message - The error's message.
     * @param {TransactionErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: TransactionErrorOptions & ErrorOptions);
    /**
     * The error's reason.
     *
     * @type {string}
     */
    reason: string;
    /**
     * The transaction's hash, if the error occurred after the transaction may have been broadcast.
     * When set, the transaction may still be executed: check it before sending it again.
     *
     * @type {string | undefined}
     */
    hash: string | undefined;
}
/**
 * Thrown when a transfer fails with an error.
 */
export class TransferError extends WdkError {
    /**
     * Creates a new transaction error.
     *
     * @param {string} message - The error's message.
     * @param {TransferErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: TransferErrorOptions & ErrorOptions);
    /**
     * The error's reason.
     *
     * @type {string}
     */
    reason: string;
    /**
     * The transaction's hash, if the error occurred after the transaction may have been broadcast.
     * When set, the transaction may still be executed: check it before sending it again.
     *
     * @type {string | undefined}
     */
    hash: string | undefined;
}
/**
 * Thrown when an operation exceeds its maximum fee threshold.
 */
export class MaximumFeeExceededError extends WdkError {
    /**
     * Creates a new maximum fee exceeded error.
     *
     * @param {string} message - The error's message.
     * @param {ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: ErrorOptions);
}
/**
 * Thrown when an operation times out.
 */
export class TimeoutError extends WdkError {
    /**
     * Create a new timeout error.
     *
     * @param {string} message - The error's message.
     */
    constructor(message: string);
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
    constructor(message: string);
}
export type ProviderErrorOptions = {
    /**
     * - The error's reason.
     */
    reason: ProviderErrorReason;
};
export type TransactionErrorOptions = {
    /**
     * - The error's reason.
     */
    reason: TransactionErrorReason;
    /**
     * - The transaction's hash, if the error occurred after the transaction may have been broadcast.
     */
    hash?: string;
};
export type TransferErrorOptions = {
    /**
     * - The error's reason.
     */
    reason: TransferErrorReason;
    /**
     * - The transaction's hash, if the error occurred after the transaction may have been broadcast.
     */
    hash?: string;
};
