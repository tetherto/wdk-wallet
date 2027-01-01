/** @interface */
export interface ILendingProtocol {
    /**
     * The protocol's type.
     *
     * @type {'lending'}
     */
    get protocolType(): "lending";
    /**
     * Supplies a specific token amount to the lending pool.
     *
     * @param {SupplyOptions} options - The supply's options.
     * @returns {Promise<SupplyResult>} The supply's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a supply.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the supply options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the supply reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {SupplyError} If the supply fails at the network or protocol level, either because the blockchain or the
     *   protocol rejects it or because its execution fails. See {@link SupplyErrorReason} for the list of possible
     *   reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the supply max. fee option.
     */
    supply(options: SupplyOptions): Promise<SupplyResult>;
    /**
     * Quotes the costs of a supply operation.
     *
     * @param {SupplyOptions} options - The supply's options.
     * @returns {Promise<Omit<SupplyResult, 'hash'>>} The supply's costs.
     * @throws {ReadOnlyAccountRequiredError} If the protocol requires a read-only or full account to quote the costs of a supply.
     * @throws {ValueError} If the supply options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {SupplyError} If the supply would fail at the network or protocol level, either because the blockchain or
     *   the protocol would reject it or because its execution would fail. See {@link SupplyErrorReason} for the list of
     *   possible reasons.
     */
    quoteSupply(options: SupplyOptions): Promise<Omit<SupplyResult, "hash">>;
    /**
     * Withdraws a specific token amount from the pool.
     *
     * @param {WithdrawOptions} options - The withdraw's options.
     * @returns {Promise<WithdrawResult>} The withdraw's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a withdraw.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the withdraw options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the withdraw reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {WithdrawError} If the withdraw fails at the network or protocol level, either because the blockchain or
     *   the protocol rejects it or because its execution fails. See {@link WithdrawErrorReason} for the list of possible
     *   reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the withdraw max. fee option.
     */
    withdraw(options: WithdrawOptions): Promise<WithdrawResult>;
    /**
     * Quotes the costs of a withdraw operation.
     *
     * @param {WithdrawOptions} options - The withdraw's options.
     * @returns {Promise<Omit<WithdrawResult, 'hash'>>} The withdraw's costs.
     * @throws {ReadOnlyAccountRequiredError} If the protocol requires a read-only or full account to quote the costs of a supply.
     * @throws {ValueError} If the withdraw options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {WithdrawError} If the withdraw would fail at the network or protocol level, either because the blockchain
     *   or the protocol would reject it or because its execution would fail. See {@link WithdrawErrorReason} for the list
     *   of possible reasons.
     */
    quoteWithdraw(options: WithdrawOptions): Promise<Omit<WithdrawResult, "hash">>;
    /**
     * Borrows a specific token amount.
     *
     * @param {BorrowOptions} options - The borrow's options.
     * @returns {Promise<BorrowResult>} The borrow's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a borrow.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the borrow options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the borrow reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {BorrowError} If the borrow fails at the network or protocol level, either because the blockchain or the
     *   protocol rejects it or because its execution fails. See {@link BorrowErrorReason} for the list of possible
     *   reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the borrow max. fee option.
     */
    borrow(options: BorrowOptions): Promise<BorrowResult>;
    /**
     * Quotes the costs of a borrow operation.
     *
     * @param {BorrowOptions} options - The borrow's options.
     * @returns {Promise<Omit<BorrowResult, 'hash'>>} The borrow's costs.
     * @throws {ReadOnlyAccountRequiredError} If the protocol requires a read-only or full account to quote the costs of a borrow.
     * @throws {ValueError} If the borrow options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {BorrowError} If the borrow would fail at the network or protocol level, either because the blockchain or
     *   the protocol would reject it or because its execution would fail. See {@link BorrowErrorReason} for the list of
     *   possible reasons.
     */
    quoteBorrow(options: BorrowOptions): Promise<Omit<BorrowResult, "hash">>;
    /**
     * Repays a specific token amount.
     *
     * @param {RepayOptions} options - The repay's options.
     * @returns {Promise<RepayResult>} The repay's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a repay.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the repay options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the repay reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {RepayError} If the repay fails at the network or protocol level, either because the blockchain or the
     *   protocol rejects it or because its execution fails. See {@link RepayErrorReason} for the list of possible
     *   reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the repay max. fee option.
     */
    repay(options: RepayOptions): Promise<RepayResult>;
    /**
     * Quotes the costs of a repay operation.
     *
     * @param {RepayOptions} options - The repay's options.
     * @returns {Promise<Omit<RepayResult, 'hash'>>} The repay's costs.
     * @throws {ReadOnlyAccountRequiredError} If the protocol requires a read-only or full account to quote the costs of a repay.
     * @throws {ValueError} If the repay options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {RepayError} If the repay would fail at the network or protocol level, either because the blockchain or the
     *   protocol would reject it or because its execution would fail. See {@link RepayErrorReason} for the list of
     *   possible reasons.
     */
    quoteRepay(options: RepayOptions): Promise<Omit<RepayResult, "hash">>;
}
/**
 * @abstract
 * @implements {ILendingProtocol}
 */
export default abstract class LendingProtocol implements ILendingProtocol {
    /**
     * Creates a new lending protocol.
     *
     * @overload
     * @param {IWalletAccount} account - The wallet account to use to interact with the protocol.
     */
    constructor(account: IWalletAccount);
    /**
     * Creates a new read-only lending protocol.
     *
     * @overload
     * @param {IWalletAccountReadOnly} account - The wallet account to use to interact with the protocol.
     */
    constructor(account: IWalletAccountReadOnly);
    /**
     * The wallet account to use to interact with the protocol.
     *
     * @protected
     * @type {IWalletAccountReadOnly | IWalletAccount}
     */
    protected _account: IWalletAccountReadOnly | IWalletAccount;
    /**
     * The protocol's type.
     *
     * @type {'lending'}
     */
    get protocolType(): "lending";
    /**
     * Supplies a specific token amount to the lending pool.
     *
     * @abstract
     * @param {SupplyOptions} options - The supply's options.
     * @returns {Promise<SupplyResult>} The supply's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a supply.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the supply options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the supply reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {SupplyError} If the supply fails at the network or protocol level, either because the blockchain or the
     *   protocol rejects it or because its execution fails. See {@link SupplyErrorReason} for the list of possible
     *   reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the supply max. fee option.
     */
    abstract supply(options: SupplyOptions): Promise<SupplyResult>;
    /**
     * Quotes the costs of a supply operation.
     *
     * @abstract
     * @param {SupplyOptions} options - The supply's options.
     * @returns {Promise<Omit<SupplyResult, 'hash'>>} The supply's costs.
     * @throws {ValueError} If the supply options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {SupplyError} If the supply would fail at the network or protocol level, either because the blockchain or
     *   the protocol would reject it or because its execution would fail. See {@link SupplyErrorReason} for the list of
     *   possible reasons.
     */
    abstract quoteSupply(options: SupplyOptions): Promise<Omit<SupplyResult, "hash">>;
    /**
     * Withdraws a specific token amount from the pool.
     *
     * @abstract
     * @param {WithdrawOptions} options - The withdraw's options.
     * @returns {Promise<WithdrawResult>} The withdraw's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a withdraw.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the withdraw options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the withdraw reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {WithdrawError} If the withdraw fails at the network or protocol level, either because the blockchain or
     *   the protocol rejects it or because its execution fails. See {@link WithdrawErrorReason} for the list of possible
     *   reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the withdraw max. fee option.
     */
    abstract withdraw(options: WithdrawOptions): Promise<WithdrawResult>;
    /**
     * Quotes the costs of a withdraw operation.
     *
     * @abstract
     * @param {WithdrawOptions} options - The withdraw's options.
     * @returns {Promise<Omit<WithdrawResult, 'hash'>>} The withdraw's costs.
     * @throws {ValueError} If the withdraw options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {WithdrawError} If the withdraw would fail at the network or protocol level, either because the blockchain
     *   or the protocol would reject it or because its execution would fail. See {@link WithdrawErrorReason} for the list
     *   of possible reasons.
     */
    abstract quoteWithdraw(options: WithdrawOptions): Promise<Omit<WithdrawResult, "hash">>;
    /**
     * Borrows a specific token amount.
     *
     * @abstract
     * @param {BorrowOptions} options - The borrow's options.
     * @returns {Promise<BorrowResult>} The borrow's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a borrow.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the borrow options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the borrow reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {BorrowError} If the borrow fails at the network or protocol level, either because the blockchain or the
     *   protocol rejects it or because its execution fails. See {@link BorrowErrorReason} for the list of possible
     *   reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the borrow max. fee option.
     */
    abstract borrow(options: BorrowOptions): Promise<BorrowResult>;
    /**
     * Quotes the costs of a borrow operation.
     *
     * @abstract
     * @param {BorrowOptions} options - The borrow's options.
     * @returns {Promise<Omit<BorrowResult, 'hash'>>} The borrow's costs.
     * @throws {ValueError} If the borrow options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {BorrowError} If the borrow would fail at the network or protocol level, either because the blockchain or
     *   the protocol would reject it or because its execution would fail. See {@link BorrowErrorReason} for the list of
     *   possible reasons.
     */
    abstract quoteBorrow(options: BorrowOptions): Promise<Omit<BorrowResult, "hash">>;
    /**
     * Repays a specific token amount.
     *
     * @abstract
     * @param {RepayOptions} options - The borrow's options.
     * @returns {Promise<RepayResult>} The repay's result.
     * @throws {AccountRequiredError} If the protocol requires a full account to perform a repay.
     * @throws {DisposalError} If the account has been disposed.
     * @throws {ValueError} If the repay options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it, before the repay reaches the network. See {@link ProviderErrorReason} for the list of possible
     *   reasons.
     * @throws {RepayError} If the repay fails at the network or protocol level, either because the blockchain or the
     *   protocol rejects it or because its execution fails. See {@link RepayErrorReason} for the list of possible
     *   reasons.
     * @throws {MaximumFeeExceededError} If the costs of the transaction exceed the repay max. fee option.
     */
    abstract repay(options: RepayOptions): Promise<RepayResult>;
    /**
     * Quotes the costs of a repay operation.
     *
     * @abstract
     * @param {RepayOptions} options - The repay's options.
     * @returns {Promise<Omit<RepayResult, 'hash'>>} The repay's costs.
     * @throws {ValueError} If the repay options are not valid.
     * @throws {InvalidTokenError} If the token's address doesn't match an existing token on the network.
     * @throws {ConfigurationError} If the operation requires a setting that is either missing from or invalid in the
     *   configuration of the protocol or the account bound to it.
     * @throws {NetworkError} If a connection error occurs during the interaction with the provider.
     * @throws {TimeoutError} If the operation fails due to a client-side timeout.
     * @throws {ProviderError} If an error occurs while sending the request to the provider, or the provider itself fails
     *   to handle it. See {@link ProviderErrorReason} for the list of possible reasons.
     * @throws {RepayError} If the repay would fail at the network or protocol level, either because the blockchain or the
     *   protocol would reject it or because its execution would fail. See {@link RepayErrorReason} for the list of
     *   possible reasons.
     */
    abstract quoteRepay(options: RepayOptions): Promise<Omit<RepayResult, "hash">>;
}
export type IWalletAccountReadOnly = import("../wallet-account-read-only.js").IWalletAccountReadOnly;
export type IWalletAccount = import("../wallet-account.js").IWalletAccount;
export type AccountRequiredError = import("./errors.js").AccountRequiredError;
export type ConfigurationError = import("./errors.js").ConfigurationError;
export type DisposalError = import("./errors.js").DisposalError;
export type BorrowError = import("./errors.js").BorrowError;
export type BorrowErrorReason = import("./errors.js").BorrowErrorReason;
export type InvalidTokenError = import("./errors.js").InvalidTokenError;
export type MaximumFeeExceededError = import("./errors.js").MaximumFeeExceededError;
export type NetworkError = import("./errors.js").NetworkError;
export type ReadOnlyAccountRequiredError = import("./errors.js").ReadOnlyAccountRequiredError;
export type ProviderError = import("./errors.js").ProviderError;
export type ProviderErrorReason = import("./errors.js").ProviderErrorReason;
export type RepayError = import("./errors.js").RepayError;
export type RepayErrorReason = import("./errors.js").RepayErrorReason;
export type SupplyError = import("./errors.js").SupplyError;
export type SupplyErrorReason = import("./errors.js").SupplyErrorReason;
export type TimeoutError = import("./errors.js").TimeoutError;
export type ValueError = import("./errors.js").ValueError;
export type WithdrawError = import("./errors.js").WithdrawError;
export type WithdrawErrorReason = import("./errors.js").WithdrawErrorReason;
export type SupplyOptions = {
    /**
     * - The address of the token to supply.
     */
    token: string;
    /**
     * - The amount of tokens to supply (in base unit).
     */
    amount: number | bigint;
    /**
     * - The address on behalf of which the supply operation should be performed. If not set, the supply operation will be performed on behalf of the account itself.
     */
    onBehalfOf?: string;
};
export type SupplyResult = {
    /**
     * - The hash of the supply operation.
     */
    hash: string;
    /**
     * - The gas cost.
     */
    fee: bigint;
};
export type WithdrawOptions = {
    /**
     * - The address of the token to withdraw.
     */
    token: string;
    /**
     * - The amount of tokens to withdraw (in base unit).
     */
    amount: number | bigint;
    /**
     * - The address that should receive the tokens. If not set, the account itself will receive the funds.
     */
    to?: string;
};
export type WithdrawResult = {
    /**
     * - The hash of the withdraw operation.
     */
    hash: string;
    /**
     * - The gas cost.
     */
    fee: bigint;
};
export type BorrowOptions = {
    /**
     * - The address of the token to borrow.
     */
    token: string;
    /**
     * - The amount of tokens to borrow (in base unit).
     */
    amount: number | bigint;
    /**
     * - The address on behalf of which the borrow operation should be performed. If not set, the borrow operation will be performed on behalf of the account itself.
     */
    onBehalfOf?: string;
};
export type BorrowResult = {
    /**
     * - The hash of the borrow operation.
     */
    hash: string;
    /**
     * - The gas cost.
     */
    fee: bigint;
};
export type RepayOptions = {
    /**
     * - The address of the token to repay.
     */
    token: string;
    /**
     * - The amount of tokens to repay (in base unit).
     */
    amount: number | bigint;
    /**
     * - The address on behalf of which the repay operation should be performed. If not set, the repay operation will be performed on behalf of the account itself.
     */
    onBehalfOf?: string;
};
export type RepayResult = {
    /**
     * - The hash of the repay operation.
     */
    hash: string;
    /**
     * - The gas cost.
     */
    fee: bigint;
};
