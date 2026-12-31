/** @interface */
export interface IBridgeOperations {
    /**
     * Bridges a token to a different blockchain.
     *
     * @param {BridgeOptions} options - The bridge's options.
     * @returns {Promise<BridgeResult>} The bridge's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a bridge.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the bridge options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the bridge reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {BridgeError} If the bridge fails at the network or protocol level, either because the blockchain or the
     *   protocol rejects it or because its execution fails. See {@link BridgeErrorReason} for the list of possible
     *   reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the bridge max. fee option.
     */
    bridge(options: BridgeOptions): Promise<BridgeResult>;
    /**
     * Quotes the costs of a bridge operation.
     *
     * @param {BridgeOptions} options - The bridge's options.
     * @returns {Promise<Omit<BridgeResult, 'hash'>>} The bridge's quotes.
     * @throws {ReadOnlyAccountRequiredError} If the protocol requires a read-only or full account to quote the costs of a bridge.
     * @throws {ValueError} If the bridge options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {BridgeError} If the bridge would fail at the network or protocol level, either because the blockchain or
     *   the protocol would reject it or because its execution would fail. See {@link BridgeErrorReason} for the list of
     *   possible reasons.
     */
    quoteBridge(options: BridgeOptions): Promise<Omit<BridgeResult, "hash">>;
}
/** @interface */
export interface IBridgeProtocol extends IBridgeOperations {
    /**
     * The protocol's type.
     *
     * @type {'bridge'}
     */
    get protocolType(): "bridge";
}
/**
 * @abstract
 * @implements {IBridgeProtocol}
 */
export default abstract class BridgeProtocol implements IBridgeProtocol {
    /**
     * Creates a new bridge protocol.
     *
     * @overload
     * @param {IWalletAccount} account - The wallet account to use to interact with the protocol.
     * @param {BridgeProtocolConfig} [config] - The bridge protocol configuration.
     */
    constructor(account: IWalletAccount, config?: BridgeProtocolConfig);
    /**
     * Creates a new read-only bridge protocol.
     *
     * @overload
     * @param {IWalletAccountReadOnly} account - The wallet account to use to interact with the protocol.
     * @param {BridgeProtocolConfig} [config] - The bridge protocol configuration.
     */
    constructor(account: IWalletAccountReadOnly, config?: BridgeProtocolConfig);
    /**
     * The wallet account to use to interact with the protocol.
     *
     * @protected
     * @type {IWalletAccountReadOnly | IWalletAccount}
     */
    protected _account: IWalletAccountReadOnly | IWalletAccount;
    /**
     * The bridge protocol configuration.
     *
     * @protected
     * @type {BridgeProtocolConfig}
     */
    protected _config: BridgeProtocolConfig;
    /**
     * The protocol's type.
     *
     * @type {'bridge'}
     */
    get protocolType(): "bridge";
    /**
     * Bridges a token to a different blockchain.
     *
     * @abstract
     * @param {BridgeOptions} options - The bridge's options.
     * @returns {Promise<BridgeResult>} The bridge's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a bridge.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the bridge options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the bridge reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {BridgeError} If the bridge fails at the network or protocol level, either because the blockchain or the
     *   protocol rejects it or because its execution fails. See {@link BridgeErrorReason} for the list of possible
     *   reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the bridge max. fee option.
     */
    abstract bridge(options: BridgeOptions): Promise<BridgeResult>;
    /**
     * Quotes the costs of a bridge operation.
     *
     * @abstract
     * @param {BridgeOptions} options - The bridge's options.
     * @returns {Promise<Omit<BridgeResult, 'hash'>>} The bridge's quotes.
     * @throws {ValueError} If the bridge options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {BridgeError} If the bridge would fail at the network or protocol level, either because the blockchain or
     *   the protocol would reject it or because its execution would fail. See {@link BridgeErrorReason} for the list of
     *   possible reasons.
     */
    abstract quoteBridge(options: BridgeOptions): Promise<Omit<BridgeResult, "hash">>;
}
export type IWalletAccountReadOnly = import("../wallet-account-read-only.js").IWalletAccountReadOnly;
export type IWalletAccount = import("../wallet-account.js").IWalletAccount;
export type AccountRequiredError = import("./errors.js").AccountRequiredError;
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type DisposalError = import("./errors.js").DisposalError;
export type BridgeError = import("./errors.js").BridgeError;
export type BridgeErrorReason = import("./errors.js").BridgeErrorReason;
export type InvalidTokenError = import("./errors.js").InvalidTokenError;
export type MaximumFeeExceededError = import("./errors.js").MaximumFeeExceededError;
export type NetworkError = import("./errors.js").NetworkError;
export type ReadOnlyAccountRequiredError = import("./errors.js").ReadOnlyAccountRequiredError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type ValueError = import("./errors.js").ValueError;
export type BridgeProtocolConfig = {
    /**
     * - The maximum fee amount for bridge operations.
     */
    bridgeMaxFee?: number | bigint;
};
export type BridgeOptions = {
    /**
     * - The identifier of the destination blockchain (e.g., "arbitrum").
     */
    toChain: string;
    /**
     * - The address of the recipient.
     */
    recipient: string;
    /**
     * - The address of the token to bridge.
     */
    fromToken: string;
    /**
     * - The amount of tokens to bridge to the destination chain (in base unit).
     */
    fromTokenAmount: number | bigint;
};
export type BridgeResult = {
    /**
     * - The hash of the bridge operation.
     */
    hash: string;
    /**
     * - The gas cost.
     */
    fee: bigint;
    /**
     * - The amount of native tokens paid to the bridge protocol.
     */
    bridgeFee: bigint;
};
