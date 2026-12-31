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

import SwapProtocol, { ISwapProtocol } from './swap-protocol.js'

import BridgeProtocol, { IBridgeProtocol } from './bridge-protocol.js'

import LendingProtocol, { ILendingProtocol } from './lending-protocol.js'

import FiatProtocol, { IFiatProtocol } from './fiat-protocol.js'

import SwidgeProtocol, { ISwidgeProtocol } from './swidge-protocol.js'

import SdaProtocol, { ISdaProtocol } from './sda-protocol.js'

/** @typedef {ISwapProtocol | IBridgeProtocol | ILendingProtocol | IFiatProtocol | ISwidgeProtocol | ISdaProtocol} Protocol */

/** @typedef {import('./swap-protocol.js').ISwapOperations} ISwapOperations */
/** @typedef {import('./swap-protocol.js').SwapProtocolConfig} SwapProtocolConfig */
/** @typedef {import('./swap-protocol.js').SwapOptions} SwapOptions */
/** @typedef {import('./swap-protocol.js').SwapResult} SwapResult */

/** @typedef {import('./bridge-protocol.js').IBridgeOperations} IBridgeOperations */
/** @typedef {import('./bridge-protocol.js').BridgeProtocolConfig} BridgeProtocolConfig */
/** @typedef {import('./bridge-protocol.js').BridgeOptions} BridgeOptions */
/** @typedef {import('./bridge-protocol.js').BridgeResult} BridgeResult */

/** @typedef {import('./lending-protocol.js').SupplyOptions} SupplyOptions */
/** @typedef {import('./lending-protocol.js').SupplyResult} SupplyResult */
/** @typedef {import('./lending-protocol.js').WithdrawOptions} WithdrawOptions */
/** @typedef {import('./lending-protocol.js').WithdrawResult} WithdrawResult */
/** @typedef {import('./lending-protocol.js').BorrowOptions} BorrowOptions */
/** @typedef {import('./lending-protocol.js').BorrowResult} BorrowResult */
/** @typedef {import('./lending-protocol.js').RepayOptions} RepayOptions */
/** @typedef {import('./lending-protocol.js').RepayResult} RepayResult */

/** @typedef {import('./fiat-protocol.js').BuyOptions} BuyOptions */
/** @typedef {import('./fiat-protocol.js').BuyCommonOptions} BuyCommonOptions */
/** @typedef {import('./fiat-protocol.js').BuyExactCryptoAmountOptions} BuyExactCryptoAmountOptions */
/** @typedef {import('./fiat-protocol.js').BuyWithFiatAmountOptions} BuyWithFiatAmountOptions */
/** @typedef {import('./fiat-protocol.js').BuyResult} BuyResult */
/** @typedef {import('./fiat-protocol.js').SellOptions} SellOptions */
/** @typedef {import('./fiat-protocol.js').SellCommonOptions} SellCommonOptions */
/** @typedef {import('./fiat-protocol.js').SellExactCryptoAmountOptions} SellExactCryptoAmountOptions */
/** @typedef {import('./fiat-protocol.js').SellForFiatAmountOptions} SellForFiatAmountOptions */
/** @typedef {import('./fiat-protocol.js').SellResult} SellResult */
/** @typedef {import('./fiat-protocol.js').FiatQuote} FiatQuote */
/** @typedef {import('./fiat-protocol.js').FiatTransactionStatus} FiatTransactionStatus */
/** @typedef {import('./fiat-protocol.js').FiatTransactionDetail} FiatTransactionDetail */
/** @typedef {import('./fiat-protocol.js').SupportedCryptoAsset} SupportedCryptoAsset */
/** @typedef {import('./fiat-protocol.js').SupportedFiatCurrency} SupportedFiatCurrency */
/** @typedef {import('./fiat-protocol.js').SupportedCountry} SupportedCountry */

/** @typedef {import('./swidge-protocol.js').SwidgeStatus} SwidgeStatus */
/** @typedef {import('./swidge-protocol.js').SwidgeFeeType} SwidgeFeeType */
/** @typedef {import('./swidge-protocol.js').SwidgeProtocolConfig} SwidgeProtocolConfig */
/** @typedef {import('./swidge-protocol.js').SwidgeOptions} SwidgeOptions */
/** @typedef {import('./swidge-protocol.js').SwidgeCommonOptions} SwidgeCommonOptions */
/** @typedef {import('./swidge-protocol.js').SwidgeExactInOptions} SwidgeExactInOptions */
/** @typedef {import('./swidge-protocol.js').SwidgeExactOutOptions} SwidgeExactOutOptions */
/** @typedef {import('./swidge-protocol.js').SwidgeFee} SwidgeFee */
/** @typedef {import('./swidge-protocol.js').SwidgeTransaction} SwidgeTransaction */
/** @typedef {import('./swidge-protocol.js').SwidgeQuote} SwidgeQuote */
/** @typedef {import('./swidge-protocol.js').SwidgeResult} SwidgeResult */
/** @typedef {import('./swidge-protocol.js').SwidgeStatusOptions} SwidgeStatusOptions */
/** @typedef {import('./swidge-protocol.js').SwidgeStatusResult} SwidgeStatusResult */
/** @typedef {import('./swidge-protocol.js').SwidgeSupportedChain} SwidgeSupportedChain */
/** @typedef {import('./swidge-protocol.js').SwidgeSupportedToken} SwidgeSupportedToken */
/** @typedef {import('./swidge-protocol.js').SwidgeSupportedTokensOptions} SwidgeSupportedTokensOptions */

/** @typedef {import('./sda-protocol.js').Blockchain} Blockchain */
/** @typedef {import('./sda-protocol.js').SdaToken} SdaToken */
/** @typedef {import('./sda-protocol.js').SdaDepositAddressLimits} SdaDepositAddressLimits */
/** @typedef {import('./sda-protocol.js').SdaRoutesOptions} SdaRoutesOptions */
/** @typedef {import('./sda-protocol.js').SdaRoute} SdaRoute */
/** @typedef {import('./sda-protocol.js').SdaDepositOptions} SdaDepositOptions */
/** @typedef {import('./sda-protocol.js').SdaFeeType} SdaFeeType */
/** @typedef {import('./sda-protocol.js').SdaFee} SdaFee */
/** @typedef {import('./sda-protocol.js').SdaDepositQuote} SdaDepositQuote */
/** @typedef {import('./sda-protocol.js').SdaCreateDepositAddressOptions} SdaCreateDepositAddressOptions */
/** @typedef {import('./sda-protocol.js').SdaDepositAddress} SdaDepositAddress */
/** @typedef {import('./sda-protocol.js').SdaTransferStatus} SdaTransferStatus */
/** @typedef {import('./sda-protocol.js').SdaTransfer} SdaTransfer */
/** @typedef {import('./sda-protocol.js').SdaTransfersOptions} SdaTransfersOptions */
/** @typedef {import('./sda-protocol.js').SdaRecoverById} SdaRecoverById */
/** @typedef {import('./sda-protocol.js').SdaRecoverByAddress} SdaRecoverByAddress */
/** @typedef {import('./sda-protocol.js').SdaRecoveryOptions} SdaRecoveryOptions */
/** @typedef {import('./sda-protocol.js').SdaRecoveryResult} SdaRecoveryResult */

/** @typedef {import('./errors.js').ModuleId} ModuleId */
/** @typedef {import('./errors.js').Reason} Reason */
/** @typedef {import('./errors.js').CustomReason} CustomReason */
/** @typedef {import('./errors.js').SwapErrorOptions} SwapErrorOptions */
/** @typedef {import('./errors.js').BridgeErrorOptions} BridgeErrorOptions */
/** @typedef {import('./errors.js').SupplyErrorOptions} SupplyErrorOptions */
/** @typedef {import('./errors.js').WithdrawErrorOptions} WithdrawErrorOptions */
/** @typedef {import('./errors.js').BorrowErrorOptions} BorrowErrorOptions */
/** @typedef {import('./errors.js').RepayErrorOptions} RepayErrorOptions */
/** @typedef {import('./errors.js').BuyErrorOptions} BuyErrorOptions */
/** @typedef {import('./errors.js').SellErrorOptions} SellErrorOptions */
/** @typedef {import('./errors.js').SwidgeErrorOptions} SwidgeErrorOptions */
/** @typedef {import('./errors.js').SdaErrorOptions} SdaErrorOptions */

export { SwapProtocol, ISwapProtocol, BridgeProtocol, IBridgeProtocol, LendingProtocol, ILendingProtocol, FiatProtocol, IFiatProtocol, SwidgeProtocol, ISwidgeProtocol, SdaProtocol, ISdaProtocol }

export { AccountRequiredError, BorrowError, BorrowErrorReason, BridgeError, BridgeErrorReason, BuyError, BuyErrorReason, ConfigurationError, DisposalError, InvalidTokenError, MaximumFeeExceededError, NetworkError, NoSuchElementError, NotImplementedError, ProviderError, ProviderErrorReason, ProviderRequiredError, ReadOnlyAccountRequiredError, RepayError, RepayErrorReason, SdaError, SdaErrorReason, SellError, SellErrorReason, SupplyError, SupplyErrorReason, SwapError, SwapErrorReason, SwidgeError, SwidgeErrorReason, TimeoutError, UnsupportedOperationError, ValueError, WdkError, WithdrawError, WithdrawErrorReason } from './errors.js'
