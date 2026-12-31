/**
 * Adds owner management features to a multisig wallet.
 *
 * @interface
 */
export interface IMultisigOwnerManagement {
    /**
     * Proposes adding a new owner to the multisig wallet account.
     *
     * @param {string} owner - The owner's address.
     * @param {MultisigOptions} [options] - The multisig options.
     * @returns {Promise<MultisigProposal>} The multisig proposal.
     * @throws {ValueError} If the address or options are not valid.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {AccountNotOwnerError} If the account is not an owner of the multisig wallet.
     */
    addOwner(owner: string, options?: MultisigOptions): Promise<MultisigProposal>;
    /**
     * Proposes removing an owner from the multisig wallet account.
     *
     * @param {string} owner - The owner's address.
     * @param {MultisigOptions} [options] - The multisig options.
     * @returns {Promise<MultisigProposal>} The multisig proposal.
     * @throws {ValueError} If the address or options are not valid.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {AccountNotOwnerError} If the account is not an owner of the multisig wallet.
     */
    removeOwner(owner: string, options?: MultisigOptions): Promise<MultisigProposal>;
    /**
     * Proposes replacing an owner with a different one.
     *
     * @param {string} oldOwner - The old owner.
     * @param {string} newOwner - The new owner.
     * @returns {Promise<MultisigProposal>} The multisig proposal.
     * @throws {ValueError} If the addresses are not valid.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {AccountNotOwnerError} If the account is not an owner of the multisig wallet.
     */
    swapOwner(oldOwner: string, newOwner: string): Promise<MultisigProposal>;
    /**
     * Proposes changing the signature threshold.
     *
     * @param {number} newThreshold - The new threshold.
     * @returns {Promise<MultisigProposal>} The multisig proposal.
     * @throws {ValueError} If the threshold is not valid.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {AccountNotOwnerError} If the account is not an owner of the multisig wallet.
     */
    changeThreshold(newThreshold: number): Promise<MultisigProposal>;
}
export type MultisigProposal = import("./wallet-account-read-only-multisig.js").MultisigProposal;
export type AccountNotOwnerError = import("./errors.js").AccountNotOwnerError;
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type NetworkError = import("./errors.js").NetworkError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type ValueError = import("./errors.js").ValueError;
export type MultisigOptions = {
    /**
     * - The new amount of approvals required to execute a transaction.
     */
    threshold: number;
};
