/**
 * @interface
 * @extends {IWalletAccountReadOnly}
 * @extends {IDisposable}
 * @template [TSignedTransaction=unknown]
 */
export interface IWalletAccount<TSignedTransaction = unknown> extends IWalletAccountReadOnly, IDisposable {
    /**
     * The derivation path of this account (see [BIP-44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)),
     * or null if the account's signer is not bound to a BIP-44 position (e.g. private-key signers).
     *
     * @type {string | null}
     */
    get path(): string | null;
    /**
     * The account's key pair, or null if the account's signer does not allow
     * retrieving key material (e.g. hardware signers).
     *
     * @type {KeyPair | null}
     */
    get keyPair(): KeyPair | null;
    /**
     * Signs a message.
     *
     * @param {string} message - The message to sign.
     * @returns {Promise<string>} The message's signature.
     * @throws {DisposalError} If the account has been disposed.
     */
    sign(message: string): Promise<string>;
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
    signTransaction(tx: Transaction): Promise<TSignedTransaction>;
    /**
     * Verifies a message's signature.
     *
     * @param {string} message - The original message.
     * @param {string} signature - The signature to verify.
     * @returns {Promise<boolean>} True if the signature is valid.
     */
    verify(message: string, signature: string): Promise<boolean>;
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
    sendTransaction(tx: Transaction | TSignedTransaction): Promise<TransactionResult>;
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
    quoteSendTransaction(tx: Transaction | TSignedTransaction): Promise<Omit<TransactionResult, "hash">>;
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
    transfer(options: TransferOptions): Promise<TransferResult>;
    /**
     * Returns a read-only copy of the account.
     *
     * @returns {Promise<IWalletAccountReadOnly>} The read-only account.
     */
    toReadOnlyAccount(): Promise<IWalletAccountReadOnly>;
}
export type Transaction = import("./wallet-account-read-only.js").Transaction;
export type TransactionResult = import("./wallet-account-read-only.js").TransactionResult;
export type TransferOptions = import("./wallet-account-read-only.js").TransferOptions;
export type TransferResult = import("./wallet-account-read-only.js").TransferResult;
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type DisposalError = import("./errors.js").DisposalError;
export type InvalidTokenError = import("./errors.js").InvalidTokenError;
export type MaximumFeeExceededError = import("./errors.js").MaximumFeeExceededError;
export type NetworkError = import("./errors.js").NetworkError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type TransactionError = import("./errors.js").TransactionError;
export type TransactionErrorReason = import("./errors.js").TransactionErrorReason;
export type TransferError = import("./errors.js").TransferError;
export type TransferErrorReason = import("./errors.js").TransferErrorReason;
export type UnsupportedOperationError = import("./errors.js").UnsupportedOperationError;
export type ValueError = import("./errors.js").ValueError;
export type KeyPair = {
    /**
     * - The public key.
     */
    publicKey: Uint8Array;
    /**
     * - The private key (null if the signer exposes none or has been disposed).
     */
    privateKey: Uint8Array | null;
};
import { IWalletAccountReadOnly } from './wallet-account-read-only.js';
export type IDisposable = import("./disposable.js").IDisposable;
