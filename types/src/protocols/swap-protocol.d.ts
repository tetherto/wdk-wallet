/** @interface */
export interface ISwapOperations {
    /**
     * Swaps a pair of tokens.
     *
     * @param {SwapOptions} options - The swap's options.
     * @returns {Promise<SwapResult>} The swap's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a swap.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the swap options are not valid.
     * @throws {InvalidTokenError} If the input or output tokens don't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the swap reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {SwapError} If the swap fails at the network or protocol level, either because the blockchain or the
     *   protocol rejects it or because its execution fails. See {@link SwapErrorReason} for the list of possible reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the swap max. fee option.
     */
    swap(options: SwapOptions): Promise<SwapResult>;
    /**
     * Quotes the costs of a swap operation.
     *
     * @param {SwapOptions} options - The swap's options.
     * @returns {Promise<Omit<SwapResult, 'hash'>>} The swap's quotes.
     * @throws {ReadOnlyAccountRequiredError} If the protocol requires a read-only or full account to quote the costs of a swap.
     * @throws {ValueError} If the swap options are not valid.
     * @throws {InvalidTokenError} If the input or output tokens don't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {SwapError} If the swap would fail at the network or protocol level, either because the blockchain or the
     *   protocol would reject it or because its execution would fail. See {@link SwapErrorReason} for the list of
     *   possible reasons.
     */
    quoteSwap(options: SwapOptions): Promise<Omit<SwapResult, "hash">>;
}
/** @interface */
export interface ISwapProtocol extends ISwapOperations {
    /**
     * The protocol's type.
     *
     * @type {'swap'}
     */
    get protocolType(): "swap";
}
/**
 * @abstract
 * @implements {ISwapProtocol}
 */
export default abstract class SwapProtocol implements ISwapProtocol {
    /**
     * Creates a new swap protocol.
     *
     * @overload
     * @param {IWalletAccount} account - The wallet account to use to interact with the protocol.
     * @param {SwapProtocolConfig} [config] - The swap protocol configuration.
     */
    constructor(account: IWalletAccount, config?: SwapProtocolConfig);
    /**
     * Creates a new read-only swap protocol.
     *
     * @overload
     * @param {IWalletAccountReadOnly} account - The wallet account to use to interact with the protocol.
     * @param {SwapProtocolConfig} [config] - The swap protocol configuration.
     */
    constructor(account: IWalletAccountReadOnly, config?: SwapProtocolConfig);
    /**
     * The wallet account to use to interact with the protocol.
     *
     * @protected
     * @type {IWalletAccountReadOnly | IWalletAccount}
     */
    protected _account: IWalletAccountReadOnly | IWalletAccount;
    /**
     * The swap protocol configuration.
     *
     * @protected
     * @type {SwapProtocolConfig}
     */
    protected _config: SwapProtocolConfig;
    /**
     * The protocol's type.
     *
     * @type {'swap'}
     */
    get protocolType(): "swap";
    /**
     * Swaps a pair of tokens.
     *
     * @abstract
     * @param {SwapOptions} options - The swap's options.
     * @returns {Promise<SwapResult>} The swap's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a swap.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the swap options are not valid.
     * @throws {InvalidTokenError} If the input or output tokens don't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the swap reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {SwapError} If the swap fails at the network or protocol level, either because the blockchain or the
     *   protocol rejects it or because its execution fails. See {@link SwapErrorReason} for the list of possible reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the swap max. fee option.
     */
    abstract swap(options: SwapOptions): Promise<SwapResult>;
    /**
     * Quotes the costs of a swap operation.
     *
     * @abstract
     * @param {SwapOptions} options - The swap's options.
     * @returns {Promise<Omit<SwapResult, 'hash'>>} The swap's quotes.
     * @throws {ValueError} If the swap options are not valid.
     * @throws {InvalidTokenError} If the input or output tokens don't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {SwapError} If the swap would fail at the network or protocol level, either because the blockchain or the
     *   protocol would reject it or because its execution would fail. See {@link SwapErrorReason} for the list of
     *   possible reasons.
     */
    abstract quoteSwap(options: SwapOptions): Promise<Omit<SwapResult, "hash">>;
}
export type IWalletAccountReadOnly = import("../wallet-account-read-only.js").IWalletAccountReadOnly;
export type IWalletAccount = import("../wallet-account.js").IWalletAccount;
export type AccountRequiredError = import("./errors.js").AccountRequiredError;
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type DisposalError = import("./errors.js").DisposalError;
export type InvalidTokenError = import("./errors.js").InvalidTokenError;
export type MaximumFeeExceededError = import("./errors.js").MaximumFeeExceededError;
export type NetworkError = import("./errors.js").NetworkError;
export type ReadOnlyAccountRequiredError = import("./errors.js").ReadOnlyAccountRequiredError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type SwapError = import("./errors.js").SwapError;
export type SwapErrorReason = import("./errors.js").SwapErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type ValueError = import("./errors.js").ValueError;
export type SwapProtocolConfig = {
    /**
     * - The maximum fee amount for swap operations.
     */
    swapMaxFee?: number | bigint;
};
export type SwapOptions = SwapCommonOptions & (SwapBuyOptions | SwapSellOptions);
export type SwapCommonOptions = {
    /**
     * - The address of the token to sell.
     */
    fromToken: string;
    /**
     * - The address of the token to buy.
     */
    toToken: string;
    /**
     * - The address that will receive the output tokens. If not set, the account itself will receive the funds.
     */
    recipient?: string;
    /**
     * - The minimum acceptable amount of destination tokens to receive (in base unit).
     */
    minAmountOut?: number | bigint;
};
export type SwapBuyOptions = {
    /**
     * - The amount of input tokens to sell (in base unit).
     */
    fromTokenAmount?: never;
    /**
     * - The amount of output tokens to buy (in base unit).
     */
    toTokenAmount: number | bigint;
};
export type SwapSellOptions = {
    /**
     * - The amount of input tokens to sell (in base unit).
     */
    fromTokenAmount: number | bigint;
    /**
     * - The amount of output tokens to buy (in base unit).
     */
    toTokenAmount?: never;
};
export type SwapResult = {
    /**
     * - The hash of the swap operation.
     */
    hash: string;
    /**
     * - The gas cost.
     */
    fee: bigint;
    /**
     * - The amount of input tokens sold.
     */
    fromTokenAmount: bigint;
    /**
     * - The amount of output tokens bought.
     */
    toTokenAmount: bigint;
};
