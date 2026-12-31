/**
 * Checks that an amount can be held exactly. A bigint always can; a number only if its magnitude is at most
 * `Number.MAX_SAFE_INTEGER`, since larger numbers lose precision silently. Other checks (sign, fractions, ranges)
 * are left to the caller, unless requested through the options.
 *
 * @param {number | bigint} amount - The amount.
 * @param {string} name - The amount's name, used in the error's message.
 * @param {Object} [options] - Additional assertion options.
 * @param {boolean} [options.positive] - Also asserts that the amount is positive.
 * @param {boolean} [options.integer] - Also asserts that the amount is an integer.
 * @throws {ValueError} If the amount is a number that cannot be held exactly (including NaN and infinities), or if it
 *   fails one of the checks requested through the options.
 */
export function assertAmount(amount: number | bigint, name: string, options?: {
    positive?: boolean;
    integer?: boolean;
}): void;
export type ValueError = import("./errors.js").ValueError;
