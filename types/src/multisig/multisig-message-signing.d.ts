/**
 * Adds message-signing features to a multisig wallet.
 *
 * @interface
 */
export interface IMultisigMessageSigning extends IMultisigMessageSigningReadOnly {
    /**
     * Proposes signing a message.
     *
     * @param {string} message - The message to sign.
     * @returns {Promise<MultisigMessageProposal & MultisigSignature>} The multisig message proposal.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {AccountNotOwnerError} If the account is not an owner of the multisig wallet.
     */
    proposeMessage(message: string): Promise<MultisigMessageProposal & MultisigSignature>;
    /**
     * Approves an existing message proposal.
     *
     * @param {string} messageId - The message's hash.
     * @returns {Promise<MultisigMessageProposal & MultisigSignature>} The multisig message proposal.
     * @throws {ValueError} If the message's identifier is not a valid id.
     * @throws {NoSuchElementError} If no message exists for the given id.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   account's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {AccountNotOwnerError} If the account is not an owner of the multisig wallet.
     */
    approveMessageProposal(messageId: string): Promise<MultisigMessageProposal & MultisigSignature>;
}
export type MultisigMessageProposal = import("./multisig-message-signing-read-only.js").MultisigMessageProposal;
export type AccountNotOwnerError = import("./errors.js").AccountNotOwnerError;
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type NetworkError = import("./errors.js").NetworkError;
export type NoSuchElementError = import("./errors.js").NoSuchElementError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type ValueError = import("./errors.js").ValueError;
export type MultisigSignature = {
    /**
     * - The caller's signature.
     */
    signature: string;
};
import { IMultisigMessageSigningReadOnly } from './multisig-message-signing-read-only.js';
