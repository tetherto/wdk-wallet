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

/** @typedef {import('./src/wallet-manager.js').FeeRates} FeeRates */
/** @typedef {import('./src/wallet-manager.js').WalletConfig} WalletConfig */

/** @typedef {import('./src/wallet-account-read-only.js').Transaction} Transaction */
/** @typedef {import('./src/wallet-account-read-only.js').TransactionResult} TransactionResult */
/** @typedef {import('./src/wallet-account-read-only.js').TransferOptions} TransferOptions */
/** @typedef {import('./src/wallet-account-read-only.js').TransferResult} TransferResult */
/** @typedef {import('./src/wallet-account-read-only-simple.js').Finality} Finality */
/** @typedef {import('./src/wallet-account-read-only-simple.js').TransactionReceipt} TransactionReceipt */
/** @typedef {import('./src/wallet-account-read-only-simple.js').WaitForTransactionTarget} WaitForTransactionTarget */
/** @typedef {import('./src/wallet-account-read-only-simple.js').WaitForTransactionOptions} WaitForTransactionOptions */

/** @typedef {import('./src/wallet-account.js').KeyPair} KeyPair */

/** @typedef {import('./src/errors.js').ModuleId} ModuleId */
/** @typedef {import('./src/errors.js').Reason} Reason */
/** @typedef {import('./src/errors.js').CustomReason} CustomReason */
/** @typedef {import('./src/errors.js').ProviderErrorOptions} ProviderErrorOptions */
/** @typedef {import('./src/errors.js').TransactionErrorOptions} TransactionErrorOptions */
/** @typedef {import('./src/errors.js').TransferErrorOptions} TransferErrorOptions */

export { default } from './src/wallet-manager.js'

export { default as WalletAccountReadOnly, IWalletAccountReadOnly, FINALITY } from './src/wallet-account-read-only.js'

export { IWalletAccount } from './src/wallet-account.js'

export { ISigner } from './src/signer.js'

export { IDisposable } from './src/disposable.js'
export { assertAmount } from './src/assertions.js'

export { AssertionError, ConfigurationError, DisposalError, InvalidTokenError, InvalidSignerError, MaximumFeeExceededError, NetworkError, NoSuchElementError, NotImplementedError, ProviderError, ProviderErrorReason, ProviderRequiredError, TimeoutError, TransactionError, TransactionErrorReason, TransferError, TransferErrorReason, UnsupportedOperationError, ValueError, WdkError } from './src/errors.js'
