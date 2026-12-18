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
    get isDerivable(): boolean;
    /**
     * The signer's key pair, or null if the signer does not allow retrieving
     * key material (e.g. hardware signers).
     *
     * @type {KeyPair | null}
     */
    get keyPair(): KeyPair | null;
    /**
     * The BIP 0032 derivation path, or null if the signer is not bound to a derivation position
     * (e.g. private-key signers).
     *
     * @type {string | null}
     */
    get path(): string | null;
    /**
     * Derive a child signer using a relative path (e.g., "0'/0/0").
     *
     * @param {string} path - The relative derivation path.
     * @returns {Promise<ISigner>} The derived signer.
     * @throws {UnsupportedOperationError} If the signer does not support account derivation.
     * @throws {ValueError} If the path is not valid.
     * @throws {DisposalError} If the signer has been disposed.
     */
    derive(path: string): Promise<ISigner>;
    /**
     * Returns the signer's address.
     *
     * @returns {Promise<string>} The address.
     */
    getAddress(): Promise<string>;
    /**
     * Signs a message.
     *
     * @param {string} message - The message to sign.
     * @returns {Promise<string>} The message's signature.
     * @throws {UserRejectedError} If the person behind the signer declines to sign.
     * @throws {DisposalError} If the signer has been disposed.
     */
    sign(message: string): Promise<string>;
}
export type KeyPair = import("./wallet-account.js").KeyPair;
export type DisposalError = import("./errors.js").DisposalError;
import { IDisposable } from "./disposable.js";
export type UnsupportedOperationError = import("./errors.js").UnsupportedOperationError;
export type ValueError = import("./errors.js").ValueError;
