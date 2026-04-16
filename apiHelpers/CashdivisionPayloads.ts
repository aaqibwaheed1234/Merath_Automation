
// ─────────────────────────────────────────
// API URLS
// ─────────────────────────────────────────
export const API_URLS = {
    tarikaFundTransferStatus: 'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Transfer_Tarika_Funds_Status/',
    tarikaDistributeReq:      'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Tarika_Distribute_Req/',
    transferFundsResult:      'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Transfer_Funds_result/',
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
export function getTransferFundsResultBody(idNumber: string, tarikaRequestNumber: string, heirs: { id: string; name: string }[], ibans: string[]) {
    return {
        idNumber,
        TarikaRequestNumber: tarikaRequestNumber,
        heirs: heirs.map((heir, index) => ({
            idNumber: heir.id,
            name: heir.name,
            idType: 1,
            IBAN: ibans[index] ?? '',
            TRF_Status: 250,
            TRF_amount: '300.00',
            ErrorCode: null,
        })),
    };
}