/**
 * Adds the read-only message-signing queries to a multisig wallet.
 *
 * @interface
 */
export interface IMultisigMessageSigningReadOnly {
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
    getMessageProposals(messageIds: string[]): Promise<Record<string, MultisigMessageProposal | null>>;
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
    getMessageProposal(messageId: string): Promise<MultisigMessageProposal | null>;
}
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type NetworkError = import("./errors.js").NetworkError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type ValueError = import("./errors.js").ValueError;
export type MultisigMessageProposal = {
    /**
     * - The message's hash.
     */
    messageId: string;
    /**
     * - The original message.
     */
    message: string;
    /**
     * - The current number of confirmations.
     */
    confirmations: number;
    /**
     * - The minimum amount of confirmations to sign the message.
     */
    threshold: number;
    /**
     * - The final combined signature when the threshold is met.
     */
    combinedSignature: string | null;
};
