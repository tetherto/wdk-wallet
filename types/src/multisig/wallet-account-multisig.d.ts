/**
 * @interface
 * @extends {IDisposable}
 */
export interface IWalletAccountMultisig extends IWalletAccountReadOnlyMultisig, IDisposable {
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
     * Returns the signer's address.
     *
     * @returns {Promise<string>} The signer's address.
     */
    getSignerAddress(): Promise<string>;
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
    propose(tx: Transaction, transactionOptions?: MultisigTransactionOptions): Promise<MultisigProposal & MultisigInteractionResult>;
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
    approveProposal(proposalId: string): Promise<MultisigProposal & MultisigInteractionResult>;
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
    rejectProposal(proposalId: string): Promise<MultisigProposal>;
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
    executeProposal(proposalId: string): Promise<TransactionResult>;
}
export type Transaction = import("../wallet-account-read-only.js").Transaction;
export type TransactionResult = import("../wallet-account-read-only.js").TransactionResult;
export type KeyPair = import("../wallet-account.js").KeyPair;
export type IDisposable = import("../disposable.js").IDisposable;
export type MultisigProposal = import("./wallet-account-read-only-multisig.js").MultisigProposal;
export type AccountNotOwnerError = import("./errors.js").AccountNotOwnerError;
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type MaximumFeeExceededError = import("./errors.js").MaximumFeeExceededError;
export type NetworkError = import("./errors.js").NetworkError;
export type NoSuchElementError = import("./errors.js").NoSuchElementError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type TransactionError = import("./errors.js").TransactionError;
export type TransactionErrorReason = import("./errors.js").TransactionErrorReason;
export type ThresholdNotMetError = import("./errors.js").ThresholdNotMetError;
export type ValueError = import("./errors.js").ValueError;
export type MultisigTransactionOptions = {
    /**
     * - If true, automatically executes the transaction when the approval threshold is met (only takes effect if this signer's approval is the last one required).
     */
    autoExecute?: boolean;
};
export type MultisigInteractionResult = {
    /**
     * - The on-chain transaction produced by this call, when the call itself settles on-chain — the execution transaction when a call triggers execution, or, on backends where every proposal/approval is its own on-chain transaction, that call's transaction. Undefined when the call only updates off-chain state. Its presence does not imply the proposal executed; execution is determined solely by `status`.
     */
    transaction?: TransactionResult;
};
import { IWalletAccountReadOnlyMultisig } from './wallet-account-read-only-multisig.js';
