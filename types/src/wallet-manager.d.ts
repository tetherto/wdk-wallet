/**
 * @abstract
 * @template {ISigner} [TSigner=ISigner]
 * @implements {IDisposable}
 */
export default abstract class WalletManager<TSigner extends ISigner = ISigner> implements IDisposable {
    /**
     * Returns a random [BIP-39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) seed phrase.
     *
     * @param {12 | 24} [wordCount] - The number of words in the seed phrase (default: 12).
     * @returns {string} The seed phrase.
     */
    static getRandomSeedPhrase(wordCount?: 12 | 24): string;
    /**
     * Checks if a seed phrase is valid.
     *
     * @param {string} seedPhrase - The seed phrase.
     * @returns {boolean} True if the seed phrase is valid.
     */
    static isValidSeedPhrase(seedPhrase: string): boolean;
    /**
     * Creates a new wallet manager from a seed.
     *
     * @overload
     * @param {string | Uint8Array} seed - A BIP-39 mnemonic seed phrase, or a raw BIP-32 master seed (16-64 bytes).
     * @param {WalletConfig} [config] - The wallet configuration.
     * @throws {ValueError} If the seed is not a valid seed or BIP-39 seed phrase.
     */
    constructor(seed: string | Uint8Array, config?: WalletConfig);
    /**
     * Creates a new wallet manager from a default signer.
     *
     * @overload
     * @param {TSigner} signer - The default signer.
     * @param {WalletConfig} [config] - The wallet configuration.
     * @throws {InvalidSignerError} If the given signer doesn't support account derivation.
     */
    constructor(signer: TSigner, config?: WalletConfig);
    /** @private */
    private _seed;
    /**
     * The default signer.
     *
     * @protected
     * @type {TSigner | undefined}
     */
    protected _defaultSigner: TSigner | undefined;
    /**
     * A map between signer names and signers added via {@link addSigner}. It has a null prototype, so names
     * such as "constructor" or "__proto__" are treated as plain keys.
     *
     * @protected
     * @type {Record<string, TSigner>}
     */
    protected _signers: Record<string, TSigner>;
    /**
     * A map between derivation paths and wallet accounts. The {@link dispose} method will automatically dispose
     * the accounts in this map that hold a private key, so developers are encouraged to map all accounts accessed
     * through the {@link getAccount} and {@link getAccountByPath} methods. It has a null prototype, so lookups
     * never resolve to inherited object properties.
     *
     * @protected
     * @type {Record<string, IWalletAccount>}
     */
    protected _accounts: Record<string, IWalletAccount>;
    /**
     * The wallet configuration.
     *
     * @protected
     * @type {WalletConfig}
     */
    protected _config: WalletConfig;
    /** @private */
    private _disposed;
    /**
     * True if the wallet manager has been disposed.
     *
     * @type {boolean}
     */
    get disposed(): boolean;
    /**
     * The seed of the wallet.
     *
     * @type {Uint8Array | undefined}
     */
    get seed(): Uint8Array | undefined;
    /**
     * Registers a signer with the given name.
     *
     * @param {string} signerName - The signer name.
     * @param {TSigner} signer - The signer.
     * @returns {this} The wallet manager.
     * @throws {ValueError} If the signer name is an empty or blank string.
     * @throws {DisposalError} If the wallet manager has been disposed.
     */
    addSigner(signerName: string, signer: TSigner): this;
    /**
     * Returns the default signer, or the signer with the given name.
     *
     * @param {string} [signerName] - If set, returns the signer with the given name.
     * @returns {TSigner} The signer.
     * @throws {NoSuchElementError} If the default signer is not set, or no signers are found for the given name.
     */
    getSigner(signerName?: string): TSigner;
    /**
     * Returns a shallow copy of the map of signers registered via {@link addSigner}.
     * The default signer is not included; use {@link getSigner} with no arguments
     * to retrieve it.
     *
     * @returns {Record<string, TSigner>} A map of signer names to signers. Empty if no signers have been registered.
     */
    getSigners(): Record<string, TSigner>;
    /**
     * Returns the wallet account at a specific index (see [BIP-44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)).
     *
     * @overload
     * @param {number} [index] - The index of the account to get (default: 0).
     * @param {Object} [options] - Account options.
     * @param {string} [options.signerName] - The signer name.
     * @returns {Promise<IWalletAccount>} The account.
     * @throws {ValueError} If the index is not valid.
     * @throws {NoSuchElementError} If a signer name is given but no signer exists with that name.
     * @throws {InvalidSignerError} If the signer doesn't support account derivation.
     * @throws {DisposalError} If the wallet manager or the given signer has been disposed.
     */
    abstract getAccount(index?: number, options?: {
        signerName?: string;
    }): Promise<IWalletAccount>;
    /**
     * Returns the wallet account associated with a registered signer. For
     * non-derivable signers (e.g., private-key signers), returns the signer's
     * single account. For derivable signers, returns the wallet account at the
     * signer's root, with no further derivation.
     *
     * @overload
     * @param {string} signerName - The signer name registered via {@link addSigner}.
     * @returns {Promise<IWalletAccount>} The account.
     * @throws {NoSuchElementError} If no signer exists with the given name.
     * @throws {DisposalError} If the wallet manager or the given signer has been disposed.
     */
    abstract getAccount(signerName: string): Promise<IWalletAccount>;
    /**
     * Returns the wallet account at a specific [BIP-44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki) derivation path.
     *
     * @abstract
     * @param {string} path - The derivation path (e.g. "0'/0/0").
     * @param {Object} [options] - Account options.
     * @param {string} [options.signerName] - The signer name. Omit to use the default signer.
     * @returns {Promise<IWalletAccount>} The account.
     * @throws {ValueError} If the path is not valid.
     * @throws {NoSuchElementError} If a signer name is given but no signer exists with that name.
     * @throws {InvalidSignerError} If the signer doesn't support account derivation.
     * @throws {DisposalError} If the wallet manager or the given signer has been disposed.
     */
    abstract getAccountByPath(path: string, options?: {
        signerName?: string;
    }): Promise<IWalletAccount>;
    /**
     * Returns the current fee rates.
     *
     * @abstract
     * @returns {Promise<FeeRates>} The fee rates (in base unit).
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   wallet manager's configuration.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     */
    abstract getFeeRates(): Promise<FeeRates>;
    /**
     * Disposes the cached wallet accounts that hold a private key. An account created directly on a signer added via
     * {@link addSigner} keeps its key. Signers supplied by the caller (as the default signer or via {@link addSigner})
     * are never disposed, and the seed stored by this class is not cleared.
     */
    dispose(): void;
}
export type IWalletAccount = import("./wallet-account.js").IWalletAccount;
export type ISigner = import("./signer.js").ISigner;
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type DisposalError = import("./errors.js").DisposalError;
export type InvalidSignerError = import("./errors.js").InvalidSignerError;
export type NetworkError = import("./errors.js").NetworkError;
export type NoSuchElementError = import("./errors.js").NoSuchElementError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type ValueError = import("./errors.js").ValueError;
export type WalletConfig = {
    /**
     * - The maximum fee amount for sending transactions.
     */
    transactionMaxFee?: number | bigint;
    /**
     * - The maximum fee amount for transfer operations.
     */
    transferMaxFee?: number | bigint;
};
export type FeeRates = {
    /**
     * - The fee rate for transaction sent with normal priority.
     */
    normal: bigint;
    /**
     * - The fee rate for transaction sent with fast priority.
     */
    fast: bigint;
};
import { IDisposable } from "./disposable.js";
