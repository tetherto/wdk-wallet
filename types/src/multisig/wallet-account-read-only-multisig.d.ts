/** @interface */
export interface IWalletAccountReadOnlyMultisig extends IWalletAccountReadOnlySimple {
    /**
     * Returns true if the account also includes signing operations.
     *
     * @returns {this is IWalletAccountMultisig} True if the account also includes signing operations.
     */
    isFullAccount(): this is IWalletAccountMultisig;
    /**
     * Returns the multisig wallet account info.
     *
     * @returns {Promise<MultisigInfo>} The info.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
    */
    getMultisigInfo(): Promise<MultisigInfo>;
    /**
     * Returns a list of proposals by their identifiers.
     *
     * @param {string[]} proposalIds - The list of proposal's identifiers.
     * @returns {Promise<Record<string, MultisigProposal | null>>} For each proposal id, the proposal details or
     *   null if the proposal has not been found.
     * @throws {ValueError} If the list of proposal's identifiers contains an invalid id.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     */
    getProposals(proposalIds: string[]): Promise<Record<string, MultisigProposal | null>>;
    /**
     * Returns a proposal by its identifier.
     *
     * @param {string} proposalId - The proposal's identifier.
     * @returns {Promise<MultisigProposal | null>} The proposal details, or null if it has not been found.
     * @throws {ValueError} If the proposal's identifier is not a valid id.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     */
    getProposal(proposalId: string): Promise<MultisigProposal | null>;
    /**
     * Quotes the on-chain cost of executing a pending proposal.
     *
     * @param {string} proposalId - The proposal's id.
     * @returns {Promise<Omit<TransactionResult, 'hash'>>} The execution cost estimate.
     * @throws {ValueError} If the proposal's identifier is not a valid id.
     * @throws {NoSuchElementError} If no proposal exists for the given id.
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
    quoteExecuteProposal(proposalId: string): Promise<Omit<TransactionResult, "hash">>;
}
export type TransactionResult = import("../wallet-account-read-only.js").TransactionResult;
export type IWalletAccountMultisig = import("./wallet-account-multisig.js").IWalletAccountMultisig;
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type NetworkError = import("./errors.js").NetworkError;
export type NoSuchElementError = import("./errors.js").NoSuchElementError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type TransactionError = import("./errors.js").TransactionError;
export type TransactionErrorReason = import("./errors.js").TransactionErrorReason;
export type ValueError = import("./errors.js").ValueError;
export type MultisigInfo = {
    /**
     * - The multisig wallet account address.
     */
    address: string;
    /**
     * - The owners of the multisig wallet account.
     */
    owners: string[];
    /**
     * - The minimum amount of signatures to execute a transaction.
     */
    threshold: number;
};
export type MultisigProposal = {
    /**
     * - The proposal's id.
     */
    proposalId: string;
    /**
     * - The current number of confirmations.
     */
    confirmations: number;
    /**
     * - The minimum amount of confirmations to execute the transaction.
     */
    threshold: number;
    /**
     * - The proposal's lifecycle state: `'pending'` while it still awaits confirmations or on-chain execution, `'executed'` once it has been executed on-chain.
     */
    status: "pending" | "executed";
};
import { IWalletAccountReadOnlySimple } from '../wallet-account-read-only-simple.js';
