// Copyright 2024 Tether Operations Limited
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
'use strict'

import { ValueError } from './errors.js'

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
export function assertAmount (amount, name, options = {}) {
  if (typeof amount === 'number' && !(Math.abs(amount) <= Number.MAX_SAFE_INTEGER)) {
    throw new ValueError(`${name} must be a bigint or a number within the safe integer range: ${amount}.`)
  }

  if (options.integer && typeof amount === 'number' && !Number.isInteger(amount)) {
    throw new ValueError(`${name} must be an integer: ${amount}.`)
  }

  if (options.positive && !(amount > 0)) {
    throw new ValueError(`${name} must be positive: ${amount}.`)
  }
}
