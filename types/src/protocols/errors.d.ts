/**
 * Enum for swap error reasons.
 */
export const SwapErrorReason: {
    /**
     * Thrown when the swap fails and the network or the protocol doesn't expose enough information to determine the
     * actual cause of the error.
     */
    readonly UNKNOWN: "UNKNOWN";
    /**
     * Thrown when the account doesn't have enough native tokens to cover the costs of the swap.
     */
    readonly INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE";
    /**
     * Thrown when the account's balance of the input token is lower than the amount to sell.
     */
    readonly INSUFFICIENT_TOKEN_BALANCE: "INSUFFICIENT_TOKEN_BALANCE";
    /**
     * Thrown when the input amount is higher than the max. amount in option in buy operations, or the output amount is
     * lower than the min. amount out option in sell operations.
     */
    readonly COULD_NOT_MEET_THRESHOLD: "COULD_NOT_MEET_THRESHOLD";
    /**
     * Thrown when the actual slippage is higher than the slippage option.
     */
    readonly SLIPPAGE_TOO_HIGH: "SLIPPAGE_TOO_HIGH";
    /**
     * Thrown when the protocol supports the pair of tokens, but doesn't have enough liquidity to swap the given amount
     * (e.g., the pools are too small, or the price impact exceeds the limit set by the protocol).
     */
    readonly INSUFFICIENT_LIQUIDITY: "INSUFFICIENT_LIQUIDITY";
    /**
     * Thrown when the protocol can't find any route between the input and output tokens, regardless of the amount
     * (e.g., the protocol doesn't list one of the tokens, or no pool connects them).
     */
    readonly ROUTE_NOT_SUPPORTED: "ROUTE_NOT_SUPPORTED";
    /**
     * Thrown when the network doesn't accept the nonce of the swap's transaction, or any equivalent sequence number
     * (e.g., the nonce has already been used, or is higher than the next expected one).
     */
    readonly INVALID_NONCE: "INVALID_NONCE";
    /**
     * Thrown when the network or the protocol fails to verify the swap's signature (e.g., the signature is malformed, or
     * has been produced by the wrong key).
     */
    readonly INVALID_SIGNATURE: "INVALID_SIGNATURE";
    /**
     * Thrown when the swap's validity window ends before its execution (e.g., the price offered by the protocol is no
     * longer valid, or the transaction's deadline has passed).
     */
    readonly EXPIRED: "EXPIRED";
    /**
     * Thrown when the execution of the swap's on-chain logic fails (e.g., the protocol is not allowed to spend the input
     * tokens).
     */
    readonly REVERT: "REVERT";
};
export type SwapErrorReason = (typeof SwapErrorReason)[keyof typeof SwapErrorReason];
/**
 * Enum for bridge error reasons.
 */
export const BridgeErrorReason: {
    /**
     * Thrown when the bridge fails and the network or the protocol doesn't expose enough information to determine the
     * actual cause of the error.
     */
    readonly UNKNOWN: "UNKNOWN";
    /**
     * Thrown when the account doesn't have enough native tokens to cover the costs of the bridge.
     */
    readonly INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE";
    /**
     * Thrown when the account's balance of the token to bridge is lower than the amount to send.
     */
    readonly INSUFFICIENT_TOKEN_BALANCE: "INSUFFICIENT_TOKEN_BALANCE";
    /**
     * Thrown when the protocol supports the route, but doesn't have enough liquidity to bridge the given amount (e.g.,
     * the amount exceeds the remaining capacity of the route to the destination chain).
     */
    readonly INSUFFICIENT_LIQUIDITY: "INSUFFICIENT_LIQUIDITY";
    /**
     * Thrown when the protocol can't find any route to bridge the token to the destination chain, regardless of the
     * amount (e.g., the protocol doesn't list the token, or doesn't connect the two chains).
     */
    readonly ROUTE_NOT_SUPPORTED: "ROUTE_NOT_SUPPORTED";
    /**
     * Thrown when the network doesn't accept the nonce of the bridge's transaction, or any equivalent sequence number
     * (e.g., the nonce has already been used, or is higher than the next expected one).
     */
    readonly INVALID_NONCE: "INVALID_NONCE";
    /**
     * Thrown when the network or the protocol fails to verify the bridge's signature (e.g., the signature is malformed,
     * or has been produced by the wrong key).
     */
    readonly INVALID_SIGNATURE: "INVALID_SIGNATURE";
    /**
     * Thrown when the bridge's validity window ends before its execution (e.g., the price offered by the protocol is no
     * longer valid, or the transaction's deadline has passed).
     */
    readonly EXPIRED: "EXPIRED";
    /**
     * Thrown when the execution of the bridge's on-chain logic fails on the source chain (e.g., the protocol is not
     * allowed to spend the tokens to bridge).
     */
    readonly REVERT: "REVERT";
};
export type BridgeErrorReason = (typeof BridgeErrorReason)[keyof typeof BridgeErrorReason];
/**
 * Enum for supply error reasons.
 */
export const SupplyErrorReason: {
    /**
     * Thrown when the supply fails and the network or the protocol doesn't expose enough information to determine the
     * actual cause of the error.
     */
    readonly UNKNOWN: "UNKNOWN";
    /**
     * Thrown when the account doesn't have enough native tokens to cover the costs of the supply.
     */
    readonly INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE";
    /**
     * Thrown when the account's balance of the token to supply is lower than the amount to supply.
     */
    readonly INSUFFICIENT_TOKEN_BALANCE: "INSUFFICIENT_TOKEN_BALANCE";
    /**
     * Thrown when the supply exceeds the maximum amount of tokens that the market can currently accept (e.g., the market
     * has reached its supply cap).
     */
    readonly MAX_SUPPLY_AMOUNT_EXCEEDED: "MAX_SUPPLY_AMOUNT_EXCEEDED";
    /**
     * Thrown when the protocol doesn't have any market for the token to supply.
     */
    readonly TOKEN_NOT_SUPPORTED: "TOKEN_NOT_SUPPORTED";
    /**
     * Thrown when the protocol has a market for the token, but the market doesn't currently allow supplies (e.g., the
     * market is paused or frozen).
     */
    readonly MARKET_UNAVAILABLE: "MARKET_UNAVAILABLE";
    /**
     * Thrown when the network doesn't accept the nonce of the supply's transaction, or any equivalent sequence number
     * (e.g., the nonce has already been used, or is higher than the next expected one).
     */
    readonly INVALID_NONCE: "INVALID_NONCE";
    /**
     * Thrown when the network or the protocol fails to verify the supply's signature (e.g., the signature is malformed,
     * or has been produced by the wrong key).
     */
    readonly INVALID_SIGNATURE: "INVALID_SIGNATURE";
    /**
     * Thrown when the supply's validity window ends before its execution (e.g., the transaction's deadline has passed).
     */
    readonly EXPIRED: "EXPIRED";
    /**
     * Thrown when the execution of the supply's on-chain logic fails (e.g., the protocol is not allowed to spend the
     * tokens to supply).
     */
    readonly REVERT: "REVERT";
};
export type SupplyErrorReason = (typeof SupplyErrorReason)[keyof typeof SupplyErrorReason];
/**
 * Enum for withdraw error reasons.
 */
export const WithdrawErrorReason: {
    /**
     * Thrown when the withdraw fails and the network or the protocol doesn't expose enough information to determine the
     * actual cause of the error.
     */
    readonly UNKNOWN: "UNKNOWN";
    /**
     * Thrown when the account doesn't have enough native tokens to cover the costs of the withdraw.
     */
    readonly INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE";
    /**
     * Thrown when the amount to withdraw is higher than the amount of tokens that the account has supplied to the
     * protocol, or when the collateral left after the withdraw wouldn't be enough to cover the account's outstanding
     * debt.
     */
    readonly INSUFFICIENT_COLLATERAL: "INSUFFICIENT_COLLATERAL";
    /**
     * Thrown when the market doesn't have enough liquidity to pay out the amount to withdraw (e.g., most of the supplied
     * tokens are currently borrowed).
     */
    readonly INSUFFICIENT_LIQUIDITY: "INSUFFICIENT_LIQUIDITY";
    /**
     * Thrown when the withdraw exceeds the maximum amount of tokens that the market can currently pay out, regardless of
     * its liquidity (e.g., the market has reached its withdrawal cap for the current time window).
     */
    readonly MAX_WITHDRAW_AMOUNT_EXCEEDED: "MAX_WITHDRAW_AMOUNT_EXCEEDED";
    /**
     * Thrown when the protocol doesn't have any market for the token to withdraw.
     */
    readonly TOKEN_NOT_SUPPORTED: "TOKEN_NOT_SUPPORTED";
    /**
     * Thrown when the protocol has a market for the token, but the market doesn't currently allow withdraws (e.g., the
     * market is paused).
     */
    readonly MARKET_UNAVAILABLE: "MARKET_UNAVAILABLE";
    /**
     * Thrown when the network doesn't accept the nonce of the withdraw's transaction, or any equivalent sequence number
     * (e.g., the nonce has already been used, or is higher than the next expected one).
     */
    readonly INVALID_NONCE: "INVALID_NONCE";
    /**
     * Thrown when the network or the protocol fails to verify the withdraw's signature (e.g., the signature is malformed,
     * or has been produced by the wrong key).
     */
    readonly INVALID_SIGNATURE: "INVALID_SIGNATURE";
    /**
     * Thrown when the withdraw's validity window ends before its execution (e.g., the transaction's deadline has passed).
     */
    readonly EXPIRED: "EXPIRED";
    /**
     * Thrown when the execution of the withdraw's on-chain logic fails (e.g., the recipient can't receive the tokens).
     */
    readonly REVERT: "REVERT";
};
export type WithdrawErrorReason = (typeof WithdrawErrorReason)[keyof typeof WithdrawErrorReason];
/**
 * Enum for borrow error reasons.
 */
export const BorrowErrorReason: {
    /**
     * Thrown when the borrow fails and the network or the protocol doesn't expose enough information to determine the
     * actual cause of the error.
     */
    readonly UNKNOWN: "UNKNOWN";
    /**
     * Thrown when the account doesn't have enough native tokens to cover the costs of the borrow.
     */
    readonly INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE";
    /**
     * Thrown when the supplied collateral is not enough to cover the amount to borrow.
     */
    readonly INSUFFICIENT_COLLATERAL: "INSUFFICIENT_COLLATERAL";
    /**
     * Thrown when the market doesn't have enough liquidity to lend the amount to borrow (e.g., most of the supplied
     * tokens are already borrowed).
     */
    readonly INSUFFICIENT_LIQUIDITY: "INSUFFICIENT_LIQUIDITY";
    /**
     * Thrown when the borrow exceeds the maximum amount of tokens that the market can currently lend, regardless of its
     * liquidity (e.g., the market has reached its borrow cap).
     */
    readonly MAX_BORROW_AMOUNT_EXCEEDED: "MAX_BORROW_AMOUNT_EXCEEDED";
    /**
     * Thrown when the protocol doesn't have any market for the token to borrow.
     */
    readonly TOKEN_NOT_SUPPORTED: "TOKEN_NOT_SUPPORTED";
    /**
     * Thrown when the protocol has a market for the token, but the market doesn't currently allow borrows (e.g., the
     * market is paused or frozen, or borrowing is disabled).
     */
    readonly MARKET_UNAVAILABLE: "MARKET_UNAVAILABLE";
    /**
     * Thrown when the network doesn't accept the nonce of the borrow's transaction, or any equivalent sequence number
     * (e.g., the nonce has already been used, or is higher than the next expected one).
     */
    readonly INVALID_NONCE: "INVALID_NONCE";
    /**
     * Thrown when the network or the protocol fails to verify the borrow's signature (e.g., the signature is malformed,
     * or has been produced by the wrong key).
     */
    readonly INVALID_SIGNATURE: "INVALID_SIGNATURE";
    /**
     * Thrown when the borrow's validity window ends before its execution (e.g., the transaction's deadline has passed).
     */
    readonly EXPIRED: "EXPIRED";
    /**
     * Thrown when the execution of the borrow's on-chain logic fails (e.g., the account is not allowed to borrow on
     * behalf of the given address).
     */
    readonly REVERT: "REVERT";
};
export type BorrowErrorReason = (typeof BorrowErrorReason)[keyof typeof BorrowErrorReason];
/**
 * Enum for repay error reasons.
 */
export const RepayErrorReason: {
    /**
     * Thrown when the repay fails and the network or the protocol doesn't expose enough information to determine the
     * actual cause of the error.
     */
    readonly UNKNOWN: "UNKNOWN";
    /**
     * Thrown when the account doesn't have enough native tokens to cover the costs of the repay.
     */
    readonly INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE";
    /**
     * Thrown when the account's balance of the token to repay is lower than the amount to repay.
     */
    readonly INSUFFICIENT_TOKEN_BALANCE: "INSUFFICIENT_TOKEN_BALANCE";
    /**
     * Thrown when the amount to repay is higher than the outstanding debt (e.g., there is no debt to repay for the
     * token).
     */
    readonly MAX_REPAY_AMOUNT_EXCEEDED: "MAX_REPAY_AMOUNT_EXCEEDED";
    /**
     * Thrown when the protocol doesn't have any market for the token to repay.
     */
    readonly TOKEN_NOT_SUPPORTED: "TOKEN_NOT_SUPPORTED";
    /**
     * Thrown when the protocol has a market for the token, but the market doesn't currently allow repays (e.g., the
     * market is paused).
     */
    readonly MARKET_UNAVAILABLE: "MARKET_UNAVAILABLE";
    /**
     * Thrown when the network doesn't accept the nonce of the repay's transaction, or any equivalent sequence number
     * (e.g., the nonce has already been used, or is higher than the next expected one).
     */
    readonly INVALID_NONCE: "INVALID_NONCE";
    /**
     * Thrown when the network or the protocol fails to verify the repay's signature (e.g., the signature is malformed, or
     * has been produced by the wrong key).
     */
    readonly INVALID_SIGNATURE: "INVALID_SIGNATURE";
    /**
     * Thrown when the repay's validity window ends before its execution (e.g., the transaction's deadline has passed).
     */
    readonly EXPIRED: "EXPIRED";
    /**
     * Thrown when the execution of the repay's on-chain logic fails (e.g., the protocol is not allowed to spend the
     * tokens to repay).
     */
    readonly REVERT: "REVERT";
};
export type RepayErrorReason = (typeof RepayErrorReason)[keyof typeof RepayErrorReason];
/**
 * Enum for buy error reasons.
 */
export const BuyErrorReason: {
    /**
     * Thrown when the purchase fails and the protocol doesn't expose enough information to determine the actual cause of
     * the error.
     */
    readonly UNKNOWN: "UNKNOWN";
    /**
     * Thrown when the amount to buy is lower than the minimum currently accepted by the protocol for the given pair of
     * crypto asset and fiat currency.
     */
    readonly MIN_BUY_AMOUNT_NOT_MET: "MIN_BUY_AMOUNT_NOT_MET";
    /**
     * Thrown when the amount to buy is higher than the maximum currently accepted by the protocol (e.g., the purchase
     * exceeds the limit of the pair, or the user's daily limit).
     */
    readonly MAX_BUY_AMOUNT_EXCEEDED: "MAX_BUY_AMOUNT_EXCEEDED";
    /**
     * Thrown when the protocol doesn't support the purchase of the crypto asset with the given fiat currency (e.g., the
     * protocol doesn't list one of the two).
     */
    readonly PAIR_NOT_SUPPORTED: "PAIR_NOT_SUPPORTED";
    /**
     * Thrown when the protocol supports the pair of crypto asset and fiat currency, but doesn't currently allow its
     * purchase (e.g., the crypto asset is temporarily suspended, or there are no offers for the pair).
     */
    readonly PAIR_UNAVAILABLE: "PAIR_UNAVAILABLE";
    /**
     * Thrown when the protocol doesn't allow the purchase in the user's country or region.
     */
    readonly REGION_NOT_SUPPORTED: "REGION_NOT_SUPPORTED";
};
export type BuyErrorReason = (typeof BuyErrorReason)[keyof typeof BuyErrorReason];
/**
 * Enum for sell error reasons.
 */
export const SellErrorReason: {
    /**
     * Thrown when the sale fails and the protocol doesn't expose enough information to determine the actual cause of the
     * error.
     */
    readonly UNKNOWN: "UNKNOWN";
    /**
     * Thrown when the amount to sell is lower than the minimum currently accepted by the protocol for the given pair of
     * crypto asset and fiat currency.
     */
    readonly MIN_SELL_AMOUNT_NOT_MET: "MIN_SELL_AMOUNT_NOT_MET";
    /**
     * Thrown when the amount to sell is higher than the maximum currently accepted by the protocol (e.g., the sale
     * exceeds the limit of the pair, or the user's daily limit).
     */
    readonly MAX_SELL_AMOUNT_EXCEEDED: "MAX_SELL_AMOUNT_EXCEEDED";
    /**
     * Thrown when the protocol doesn't support the sale of the crypto asset for the given fiat currency (e.g., the
     * protocol doesn't list one of the two).
     */
    readonly PAIR_NOT_SUPPORTED: "PAIR_NOT_SUPPORTED";
    /**
     * Thrown when the protocol supports the pair of crypto asset and fiat currency, but doesn't currently allow its sale
     * (e.g., the crypto asset is temporarily suspended, or there are no offers for the pair).
     */
    readonly PAIR_UNAVAILABLE: "PAIR_UNAVAILABLE";
    /**
     * Thrown when the protocol doesn't allow the sale in the user's country or region.
     */
    readonly REGION_NOT_SUPPORTED: "REGION_NOT_SUPPORTED";
};
export type SellErrorReason = (typeof SellErrorReason)[keyof typeof SellErrorReason];
/**
 * Enum for swidge error reasons.
 */
export const SwidgeErrorReason: {
    /**
     * Thrown when the swidge fails and the network or the protocol doesn't expose enough information to determine the
     * actual cause of the error.
     */
    readonly UNKNOWN: "UNKNOWN";
    /**
     * Thrown when the account doesn't have enough native tokens to cover the costs of the swidge.
     */
    readonly INSUFFICIENT_BALANCE: "INSUFFICIENT_BALANCE";
    /**
     * Thrown when the account's balance of the source token is lower than the amount to spend.
     */
    readonly INSUFFICIENT_TOKEN_BALANCE: "INSUFFICIENT_TOKEN_BALANCE";
    /**
     * Thrown when the input amount is higher than the max. amount in option in exact-out operations, or the output amount
     * is lower than the min. amount out option in exact-in operations.
     */
    readonly COULD_NOT_MEET_THRESHOLD: "COULD_NOT_MEET_THRESHOLD";
    /**
     * Thrown when the actual slippage is higher than the slippage option.
     */
    readonly SLIPPAGE_TOO_HIGH: "SLIPPAGE_TOO_HIGH";
    /**
     * Thrown when the protocol supports the route, but doesn't have enough liquidity to swidge the given amount (e.g.,
     * the price impact exceeds the limit set by the protocol, or the amount exceeds the remaining capacity of the route).
     */
    readonly INSUFFICIENT_LIQUIDITY: "INSUFFICIENT_LIQUIDITY";
    /**
     * Thrown when the protocol can't find any route between the source and destination tokens, regardless of the amount
     * (e.g., the protocol doesn't list one of the tokens, or doesn't connect the two chains).
     */
    readonly ROUTE_NOT_SUPPORTED: "ROUTE_NOT_SUPPORTED";
    /**
     * Thrown when the network doesn't accept the nonce of the swidge's transaction, or any equivalent sequence number
     * (e.g., the nonce has already been used, or is higher than the next expected one).
     */
    readonly INVALID_NONCE: "INVALID_NONCE";
    /**
     * Thrown when the network or the protocol fails to verify the swidge's signature (e.g., the signature is malformed,
     * or has been produced by the wrong key).
     */
    readonly INVALID_SIGNATURE: "INVALID_SIGNATURE";
    /**
     * Thrown when the swidge's validity window ends before its execution (e.g., the price offered by the protocol is no
     * longer valid, or the transaction's deadline has passed).
     */
    readonly EXPIRED: "EXPIRED";
    /**
     * Thrown when the execution of the swidge's on-chain logic fails on the source chain (e.g., the protocol is not
     * allowed to spend the source tokens).
     */
    readonly REVERT: "REVERT";
};
export type SwidgeErrorReason = (typeof SwidgeErrorReason)[keyof typeof SwidgeErrorReason];
/**
 * Enum for SDA error reasons.
 */
export const SdaErrorReason: {
    /**
     * Thrown when the operation fails and the protocol doesn't expose enough information to determine the actual cause of
     * the error.
     */
    readonly UNKNOWN: "UNKNOWN";
    /**
     * Thrown when the amount to deposit is lower than the minimum the protocol currently allows for the route.
     */
    readonly MIN_DEPOSIT_AMOUNT_NOT_MET: "MIN_DEPOSIT_AMOUNT_NOT_MET";
    /**
     * Thrown when the amount to deposit is higher than the maximum the protocol currently allows for the route.
     */
    readonly MAX_DEPOSIT_AMOUNT_EXCEEDED: "MAX_DEPOSIT_AMOUNT_EXCEEDED";
    /**
     * Thrown when the protocol can't forward deposits from the source chains to the destination chain, regardless of the
     * amount (e.g., the protocol doesn't support one of the chains, or doesn't list the output token).
     */
    readonly ROUTE_NOT_SUPPORTED: "ROUTE_NOT_SUPPORTED";
    /**
     * Thrown when the authenticity of the deposit address can't be verified, so no funds should be sent to it (e.g., the
     * address returned by the protocol doesn't match the one derived by the client).
     */
    readonly ADDRESS_VERIFICATION_FAILED: "ADDRESS_VERIFICATION_FAILED";
};
export type SdaErrorReason = (typeof SdaErrorReason)[keyof typeof SdaErrorReason];
/**
 * Thrown when an operation requires an account to be set.
 */
export class AccountRequiredError extends WdkError {
    /**
     * Creates a new account required error.
     *
     * @param {string} message - The error's message.
     */
    constructor(message: string);
}
/**
 * Thrown when an operation requires a read-only account to be set.
 */
export class ReadOnlyAccountRequiredError extends AccountRequiredError {
    /**
     * Creates a new read-only account required error.
     *
     * @param {string} message - The error's message.
     */
    constructor(message: string);
}
/**
 * Thrown when a swap fails at the network or protocol level, either because the blockchain or the protocol rejects it,
 * or because its execution fails.
 */
export class SwapError extends WdkError {
    /**
     * Creates a new swap error.
     *
     * @param {string} message - The error's message.
     * @param {SwapErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: SwapErrorOptions & ErrorOptions);
    /**
     * The error's reason. It can be either one of the common reasons found in {@link SwapErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     *
     * @type {SwapErrorReason | CustomReason}
     */
    reason: SwapErrorReason | CustomReason;
}
/**
 * Thrown when a bridge fails at the network or protocol level, either because the blockchain or the protocol rejects
 * it, or because its execution fails.
 */
export class BridgeError extends WdkError {
    /**
     * Creates a new bridge error.
     *
     * @param {string} message - The error's message.
     * @param {BridgeErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: BridgeErrorOptions & ErrorOptions);
    /**
     * The error's reason. It can be either one of the common reasons found in {@link BridgeErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {BridgeErrorReason | CustomReason}
     */
    reason: BridgeErrorReason | CustomReason;
}
/**
 * Thrown when a supply fails at the network or protocol level, either because the blockchain or the protocol rejects
 * it, or because its execution fails.
 */
export class SupplyError extends WdkError {
    /**
     * Creates a new supply error.
     *
     * @param {string} message - The error's message.
     * @param {SupplyErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: SupplyErrorOptions & ErrorOptions);
    /**
     * The error's reason. It can be either one of the common reasons found in {@link SupplyErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {SupplyErrorReason | CustomReason}
     */
    reason: SupplyErrorReason | CustomReason;
}
/**
 * Thrown when a withdraw fails at the network or protocol level, either because the blockchain or the protocol rejects
 * it, or because its execution fails.
 */
export class WithdrawError extends WdkError {
    /**
     * Creates a new withdraw error.
     *
     * @param {string} message - The error's message.
     * @param {WithdrawErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: WithdrawErrorOptions & ErrorOptions);
    /**
     * The error's reason. It can be either one of the common reasons found in {@link WithdrawErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {WithdrawErrorReason | CustomReason}
     */
    reason: WithdrawErrorReason | CustomReason;
}
/**
 * Thrown when a borrow fails at the network or protocol level, either because the blockchain or the protocol rejects
 * it, or because its execution fails.
 */
export class BorrowError extends WdkError {
    /**
     * Creates a new borrow error.
     *
     * @param {string} message - The error's message.
     * @param {BorrowErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: BorrowErrorOptions & ErrorOptions);
    /**
     * The error's reason. It can be either one of the common reasons found in {@link BorrowErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {BorrowErrorReason | CustomReason}
     */
    reason: BorrowErrorReason | CustomReason;
}
/**
 * Thrown when a repay fails at the network or protocol level, either because the blockchain or the protocol rejects it,
 * or because its execution fails.
 */
export class RepayError extends WdkError {
    /**
     * Creates a new repay error.
     *
     * @param {string} message - The error's message.
     * @param {RepayErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: RepayErrorOptions & ErrorOptions);
    /**
     * The error's reason. It can be either one of the common reasons found in {@link RepayErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     *
     * @type {RepayErrorReason | CustomReason}
     */
    reason: RepayErrorReason | CustomReason;
}
/**
 * Thrown when the protocol rejects a purchase.
 */
export class BuyError extends WdkError {
    /**
     * Creates a new buy error.
     *
     * @param {string} message - The error's message.
     * @param {BuyErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: BuyErrorOptions & ErrorOptions);
    /**
     * The error's reason. It can be either one of the common reasons found in {@link BuyErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     *
     * @type {BuyErrorReason | CustomReason}
     */
    reason: BuyErrorReason | CustomReason;
}
/**
 * Thrown when the protocol rejects a sale.
 */
export class SellError extends WdkError {
    /**
     * Creates a new sell error.
     *
     * @param {string} message - The error's message.
     * @param {SellErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: SellErrorOptions & ErrorOptions);
    /**
     * The error's reason. It can be either one of the common reasons found in {@link SellErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     *
     * @type {SellErrorReason | CustomReason}
     */
    reason: SellErrorReason | CustomReason;
}
/**
 * Thrown when a swidge fails at the network or protocol level, either because the blockchain or the protocol rejects
 * it, or because its execution fails.
 */
export class SwidgeError extends WdkError {
    /**
     * Creates a new swidge error.
     *
     * @param {string} message - The error's message.
     * @param {SwidgeErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: SwidgeErrorOptions & ErrorOptions);
    /**
     * The error's reason. It can be either one of the common reasons found in {@link SwidgeErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     *
     * @type {SwidgeErrorReason | CustomReason}
     */
    reason: SwidgeErrorReason | CustomReason;
}
/**
 * Thrown when the protocol rejects an operation on a deposit address, or the deposit address can't be verified.
 */
export class SdaError extends WdkError {
    /**
     * Creates a new SDA error.
     *
     * @param {string} message - The error's message.
     * @param {SdaErrorOptions & ErrorOptions} options - The error's options.
     */
    constructor(message: string, options: SdaErrorOptions & ErrorOptions);
    /**
     * The error's reason. It can be either one of the common reasons found in {@link SdaErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     *
     * @type {SdaErrorReason | CustomReason}
     */
    reason: SdaErrorReason | CustomReason;
}
export type ModuleId = import("../errors.js").ModuleId;
export type Reason = import("../errors.js").Reason;
export type CustomReason = import("../errors.js").CustomReason;
export type SwapErrorOptions = {
    /**
     * - The error's reason. It can be either one of the common reasons found in {@link SwapErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     */
    reason: SwapErrorReason | CustomReason;
};
export type BridgeErrorOptions = {
    /**
     * - The error's reason. It can be either one of the common reasons found in {@link BridgeErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     */
    reason: BridgeErrorReason | CustomReason;
};
export type SupplyErrorOptions = {
    /**
     * - The error's reason. It can be either one of the common reasons found in {@link SupplyErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     */
    reason: SupplyErrorReason | CustomReason;
};
export type WithdrawErrorOptions = {
    /**
     * - The error's reason. It can be either one of the common reasons found in {@link WithdrawErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     */
    reason: WithdrawErrorReason | CustomReason;
};
export type BorrowErrorOptions = {
    /**
     * - The error's reason. It can be either one of the common reasons found in {@link BorrowErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     */
    reason: BorrowErrorReason | CustomReason;
};
export type RepayErrorOptions = {
    /**
     * - The error's reason. It can be either one of the common reasons found in {@link RepayErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     */
    reason: RepayErrorReason | CustomReason;
};
export type BuyErrorOptions = {
    /**
     * - The error's reason. It can be either one of the common reasons found in {@link BuyErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     */
    reason: BuyErrorReason | CustomReason;
};
export type SellErrorOptions = {
    /**
     * - The error's reason. It can be either one of the common reasons found in {@link SellErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     */
    reason: SellErrorReason | CustomReason;
};
export type SwidgeErrorOptions = {
    /**
     * - The error's reason. It can be either one of the common reasons found in {@link SwidgeErrorReason}, or if no
     * common reason fits the exception, a custom reason defined by the implementation itself
     * (see {@link CustomReason}).
     */
    reason: SwidgeErrorReason | CustomReason;
};
export type SdaErrorOptions = {
    /**
     * - The error's reason. It can be either one of the common reasons found in {@link SdaErrorReason}, or if no common
     * reason fits the exception, a custom reason defined by the implementation itself (see {@link CustomReason}).
     */
    reason: SdaErrorReason | CustomReason;
};
import { ConfigurationError } from '../errors.js';
import { DisposalError } from '../errors.js';
import { InvalidTokenError } from '../errors.js';
import { MaximumFeeExceededError } from '../errors.js';
import { NetworkError } from '../errors.js';
import { NoSuchElementError } from '../errors.js';
import { NotImplementedError } from '../errors.js';
import { ProviderError } from '../errors.js';
import { ProviderErrorReason } from '../errors.js';
import { ProviderRequiredError } from '../errors.js';
import { TimeoutError } from '../errors.js';
import { UnsupportedOperationError } from '../errors.js';
import { ValueError } from '../errors.js';
import { WdkError } from '../errors.js';
export { ConfigurationError, DisposalError, InvalidTokenError, MaximumFeeExceededError, NetworkError, NoSuchElementError, NotImplementedError, ProviderError, ProviderErrorReason, ProviderRequiredError, TimeoutError, UnsupportedOperationError, ValueError, WdkError };
