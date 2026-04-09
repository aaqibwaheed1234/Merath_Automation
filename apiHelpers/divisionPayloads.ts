import { testData } from '../test-data/testData.js';

// ─────────────────────────────────────────
// API URLS
// ─────────────────────────────────────────
export const API_URLS = {
    tarikaFundTransferStatus: `${testData.apiUrl}/api/v1/inheritance/Transfer_Tarika_Funds_Status/`,
    tarikaDistributeReq:      `${testData.apiUrl}/api/v1/inheritance/Tarika_Distribute_Req/`,
    transferFundsResult:      `${testData.apiUrl}/api/v1/inheritance/Transfer_Funds_result/`,
};

// ─────────────────────────────────────────
// TARIKA FUND TRANSFER STATUS - BANK
// ─────────────────────────────────────────
export function getTarikaFundTransferStatusBody(idNumber: string, tarikaRequestNumber: string, ibanList: string[]) {
    return {
        model: {
            idNumber,
            assetType: 240,
            TarikaRequestNumber: tarikaRequestNumber,
            requestStatus: 1,
            BankAccountStatusList: ibanList.map((iban) => ({
                IBAN: iban,
                ErrorCode: null,
                ErrorDescription: null,
                Amount: 100,
                ExchangeRate: null,
                transactionStatus: 250,
            })),
            IsCompleted: true,
        },
    };
}

// ─────────────────────────────────────────
// TARIKA DISTRIBUTE REQUEST
// ─────────────────────────────────────────
export function getTarikaDistributeReqBody(idNumber: string, tarikaRequestNumber: string) {
    return {
        idNumber,
        idType: 1,
        TarikaRequestNumber: tarikaRequestNumber,
    };
}

// ─────────────────────────────────────────
// TRANSFER FUNDS RESULT
// ─────────────────────────────────────────
export function getTransferFundsResultBody(idNumber: string, tarikaRequestNumber: string, warithId: string) {
    return {
        idNumber,
        TarikaRequestNumber: tarikaRequestNumber,
        heirs: [
            {
                idNumber: warithId,
                idType: 1,
                name: 'عبدالرحمن أحمد عبدالرحمن العباد',
                IBAN: 'SA5230120113220250000073',
                TRF_Status: 250,
                TRF_amount: '300.00',
                ErrorCode: null,
            },
        ],
    };
}
