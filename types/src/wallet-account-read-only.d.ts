/**
 * Enum that assigns a comparable ordinal to each finality level, used to check
 * whether an observed finality satisfies a requested target.
 */
export type FINALITY = number;
export namespace FINALITY {
    let pending: number;
    let dropped: number;
    let confirmed: number;
    let final: number;
}
/** @interface */
export interface IWalletAccountReadOnly extends IWalletAccountReadOnlySimple {
    /**
     * Returns true if the account also includes signing operations.
     *
     * @returns {this is IWalletAccount} True if the account also includes signing operations.
     */
    isFullAccount(): this is IWalletAccount;
    /**
     * Quotes the costs of a send transaction operation.
     *
     * @param {Transaction} tx - The transaction.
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
    quoteSendTransaction(tx: Transaction): Promise<Omit<TransactionResult, "hash">>;
    /**
     * Quotes the costs of a transfer operation.
     *
     * @param {TransferOptions} options - The transfer's options.
     * @returns {Promise<Omit<TransferResult, 'hash'>>} The transfer's quotes.
     * @throws {ValueError} If the transfer options are not valid.
     * @throws {UnsupportedOperationError} If the wallet account class doesn't support token transfers.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {TransferError} If the transfer would fail at the network level, either because the blockchain would reject
     *   it or because its execution would fail. See {@link TransferErrorReason} for the list of possible reasons.
     */
    quoteTransfer(options: TransferOptions): Promise<Omit<TransferResult, "hash">>;
}
/**
 * @abstract
 * @implements {IWalletAccountReadOnly}
 */
export default abstract class WalletAccountReadOnly implements IWalletAccountReadOnly {
    /**
     * Creates a new read-only wallet account.
     *
     * @param {string} [address] - The account's address.
     * @param {Record<string, unknown>} [config] - The account's configuration (default: an empty object).
     */
    constructor(address?: string, config?: Record<string, unknown>);
    /**
     * The default poll cadence for {@link waitForTransaction}, in milliseconds,
     * applied when the caller doesn't provide an `interval`. Subclasses override
     * it to match their chain's block time.
     *
     * @type {number}
     */
    get defaultWaitInterval(): number;
    /**
     * The default time budget for {@link waitForTransaction}, in milliseconds,
     * applied when the caller doesn't provide a `timeout`. Subclasses override it
     * to match their chain's finality expectations.
     *
     * @type {number}
     */
    get defaultWaitTimeout(): number;
    /** @private */
    private __address;
    /**
     * The account's configuration.
     *
     * @protected
     * @type {Record<string, unknown>}
     */
    protected _config: Record<string, unknown>;
    /**
     * The account's address.
     *
     * @protected
     * @type {string | undefined}
     */
    protected get _address(): string | undefined;
    /**
     * The account's configuration.
     *
     * @type {Readonly<Record<string, unknown>>}
     */
    get config(): Readonly<Record<string, unknown>>;
    /**
     * The type of blockchain the account interacts with (e.g., 'evm', 'bitcoin', 'solana').
     *
     * @abstract
     * @type {string}
     */
    abstract get blockchainType(): string;
    /**
     * The provider the account uses to interact with the network. Undefined if the account isn't connected to any provider.
     *
     * @abstract
     * @type {unknown}
     */
    abstract get provider(): unknown;
    /**
     * Returns true if the account also includes signing operations.
     *
     * @returns {this is IWalletAccount} True if the account also includes signing operations.
     */
    isFullAccount(): this is IWalletAccount;
    /**
     * Returns the account's address.
     *
     * @returns {Promise<string>} The account's address.
     */
    getAddress(): Promise<string>;
    /**
     * Verifies a message's signature.
     *
     * @param {string} message - The original message.
     * @param {string} signature - The signature to verify.
     * @returns {Promise<boolean>} True if the signature is valid.
     * @throws {UnsupportedOperationError} If the read-only wallet account class is not able to provide an implementation for the method.
     */
    verify(message: string, signature: string): Promise<boolean>;
    /**
     * Returns the account's native token balance.
     *
     * @abstract
     * @returns {Promise<bigint>} The native token balance.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     */
    abstract getBalance(): Promise<bigint>;
    /**
     * Returns the account balance for a specific token.
     *
     * @abstract
     * @param {string} tokenAddress - The smart contract address of the token.
     * @returns {Promise<bigint>} The token balance.
     * @throws {ValueError} If the token's address is not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     */
    abstract getTokenBalance(tokenAddress: string): Promise<bigint>;
    /**
     * Quotes the costs of a send transaction operation.
     *
     * @abstract
     * @param {Transaction} tx - The transaction.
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
    abstract quoteSendTransaction(tx: Transaction): Promise<Omit<TransactionResult, "hash">>;
    /**
     * Quotes the costs of a transfer operation.
     *
     * @abstract
     * @param {TransferOptions} options - The transfer's options.
     * @returns {Promise<Omit<TransferResult, 'hash'>>} The transfer's quotes.
     * @throws {ValueError} If the transfer options are not valid.
     * @throws {UnsupportedOperationError} If the wallet account class doesn't support token transfers.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {TransferError} If the transfer would fail at the network level, either because the blockchain would reject
     *   it or because its execution would fail. See {@link TransferErrorReason} for the list of possible reasons.
     */
    abstract quoteTransfer(options: TransferOptions): Promise<Omit<TransferResult, "hash">>;
    /**
     * Returns a transaction's receipt.
     *
     * @deprecated Use {@link getTransaction} instead, which returns a normalized, finality-based receipt. The native receipt fields remain available on each module's extended return type.
     * @abstract
     * @param {string} hash - The transaction's hash.
     * @returns {Promise<unknown | null>} The receipt, or null if the transaction has not been included in a block yet.
     * @throws {ValueError} If the hash is not valid.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     */
    abstract getTransactionReceipt(hash: string): Promise<unknown | null>;
    /**
     * Returns a normalized, finality-based receipt for a transaction.
     *
     * @abstract
     * @param {string} hash - The transaction's identifier (hash / signature / lt:hash).
     * @returns {Promise<TransactionReceipt>} The normalized receipt.
     * @throws {ValueError} If the hash is not a valid identifier.
     * @throws {NoSuchElementError} If no transaction has been found for the given hash.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     */
    abstract getTransaction(hash: string): Promise<TransactionReceipt>;
    /**
     * Blocks until a transaction reaches a terminal state (the requested finality
     * target or `dropped`), or times out.
     *
     * The polling loop and target resolution are chain-agnostic: this method only
     * interprets the normalized receipt returned by {@link getTransaction}. A
     * {@link NoSuchElementError} is treated as a transient not-found, so the loop
     * keeps polling until the timeout.
     *
     * @param {string} hash - The transaction's identifier.
     * @param {WaitForTransactionOptions} [options] - The wait options.
     * @returns {Promise<TransactionReceipt>} The terminal receipt: the finality target reached (inspect `success` to tell success from revert), or `dropped`.
     * @throws {ValueError} If the hash is not a valid identifier.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     */
    waitForTransaction(hash: string, options?: WaitForTransactionOptions): Promise<TransactionReceipt>;
}
export type Finality = import("./wallet-account-read-only-simple.js").Finality;
export type TransactionReceipt = import("./wallet-account-read-only-simple.js").TransactionReceipt;
export type WaitForTransactionOptions = import("./wallet-account-read-only-simple.js").WaitForTransactionOptions;
export type IWalletAccount = import("./wallet-account.js").IWalletAccount;
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type InvalidTokenError = import("./errors.js").InvalidTokenError;
export type NetworkError = import("./errors.js").NetworkError;
export type NoSuchElementError = import("./errors.js").NoSuchElementError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type TransactionError = import("./errors.js").TransactionError;
export type TransactionErrorReason = import("./errors.js").TransactionErrorReason;
export type TransferError = import("./errors.js").TransferError;
export type TransferErrorReason = import("./errors.js").TransferErrorReason;
export type UnsupportedOperationError = import("./errors.js").UnsupportedOperationError;
export type ValueError = import("./errors.js").ValueError;
export type Transaction = {
    /**
     * - The transaction's recipient.
     */
    to: string;
    /**
     * - The amount of native tokens to send to the recipient (in base unit).
     */
    value: number | bigint;
};
export type TransactionResult = {
    /**
     * - The transaction's hash.
     */
    hash: string;
    /**
     * - The gas cost.
     */
    fee: bigint;
};
export type TransferOptions = {
    /**
     * - The address of the token to transfer.
     */
    token: string;
    /**
     * - The address of the recipient.
     */
    recipient: string;
    /**
     * - The amount of tokens to transfer to the recipient (in base units).
     */
    amount: number | bigint;
};
export type TransferResult = {
    /**
     * - The hash of the transfer operation.
     */
    hash: string;
    /**
     * - The gas cost.
     */
    fee: bigint;
};
import { IWalletAccountReadOnlySimple } from './wallet-account-read-only-simple.js';
