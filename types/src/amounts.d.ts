/**
 * Checks that an amount can be held exactly. A bigint always can; a number only if its magnitude is at most
 * `Number.MAX_SAFE_INTEGER`, since larger numbers lose precision silently. Other checks (sign, fractions, ranges)
 * are left to the caller.
 *
 * @param {number | bigint} amount - The amount.
 * @param {string} name - The amount's name, used in the error's message.
 * @throws {ValueError} If the amount is a number that cannot be held exactly (including NaN and infinities).
 */
export function assertSafeAmount(amount: number | bigint, name: string): void;
