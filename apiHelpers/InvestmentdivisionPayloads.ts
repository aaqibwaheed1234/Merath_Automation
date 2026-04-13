export interface SummaryItem {
    broker_name: string;
    sub_category: string;
    heir_name: string;
    social_id: string;
    total_divisible_shares_quantity: number;
    total_non_divisible_shares_quantity: string;
}

export interface InvestmentItem {
    portfolio_number: string;
    total_non_divisible_shares: number;
}

export interface InvestmentDivisionResponse {
    code: number;
    result: {
        liquidation_approval: string;
        estate_division: {
            division_id: string;
        };
        investment_list: InvestmentItem[];
        Summary: SummaryItem[];
    }[];
}

// Captured for future APIs
export let capturedDivisionId: string | null = null;
export let capturedPortfolioNumbers: string[] = [];
export let capturedSocialIds: string[] = [];
export let capturedLiquidationApproval: string | null = null;
export let capturedHeirIBANs: string[] = [];
export let capturedHeirNames: string[] = [];
export let capturedDistributeReqResponse1: any = null;
export let capturedDistributeReqResponse2: any = null;

export function storeInvestmentResponse(response: InvestmentDivisionResponse) {
    const result = response.result[0];
    capturedDivisionId = result.estate_division.division_id;
    capturedPortfolioNumbers = result.investment_list.map((item) => item.portfolio_number);
    capturedSocialIds = result.Summary.map((item) => item.social_id);
    capturedLiquidationApproval = result.liquidation_approval;
}

import { request } from '@playwright/test';
import { testData } from '../test-data/testData.js';

export async function triggerTransferTarikaFundsAPI() {
    const apiContext = await request.newContext();
    const divisionId = capturedDivisionId!;
    const portfolioNumber = capturedPortfolioNumbers[0];
    const idNumber = testData.deceased.idNumber;

    // ── Call 1: prefix "1" ────────────────────────────────────────────────
    const payload1 = buildTransferPayload('1', divisionId, portfolioNumber, idNumber);
    console.log('Sending Transfer Tarika Funds (prefix 1) Payload:', JSON.stringify(payload1, null, 2));

    const response1 = await apiContext.post(
        'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Transfer_Tarika_Funds_Status/',
        { headers: { 'Content-Type': 'application/json' }, data: payload1 }
    );

    if (response1.ok()) {
        console.log('Transfer Tarika Funds (prefix 1) Response:', JSON.stringify(await response1.json(), null, 2));
    } else {
        console.error('❌ Transfer API prefix 1 failed:', response1.status(), await response1.text());
    }

    // ── Call 2: prefix "2" ────────────────────────────────────────────────
    const payload2 = buildTransferPayload('2', divisionId, portfolioNumber, idNumber);
    console.log('Sending Transfer Tarika Funds (prefix 2) Payload:', JSON.stringify(payload2, null, 2));

    const response2 = await apiContext.post(
        'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Transfer_Tarika_Funds_Status/',
        { headers: { 'Content-Type': 'application/json' }, data: payload2 }
    );

    if (response2.ok()) {
        console.log('Transfer Tarika Funds (prefix 2) Response:', JSON.stringify(await response2.json(), null, 2));
    } else {
        console.error('❌ Transfer API prefix 2 failed:', response2.status(), await response2.text());
    }

    console.log('✅ Transfer Tarika Funds API - Both calls done!');
}

export async function triggerTarikaDistributeReqAPI() {
    const apiContext = await request.newContext();
    const divisionId = capturedDivisionId!;
    const idNumber = testData.deceased.idNumber;

    // ── Call 1: prefix "1" ────────────────────────────────────────────────
    const payload1 = buildTarikaDistributeReqPayload('1', idNumber, divisionId);
    console.log('Sending Tarika Distribute Req (prefix 1) Payload:', JSON.stringify(payload1, null, 2));

    const response1 = await apiContext.post(
        'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Tarika_Distribute_Req/',
        { headers: { 'Content-Type': 'application/json' }, data: payload1 }
    );

    if (response1.ok()) {
        capturedDistributeReqResponse1 = await response1.json();
        console.log('Tarika Distribute Req (prefix 1) Response:', JSON.stringify(capturedDistributeReqResponse1, null, 2));
    } else {
        console.error('❌ Tarika Distribute Req prefix 1 failed:', response1.status(), await response1.text());
    }

    // ── Call 2: prefix "2" ────────────────────────────────────────────────
    const payload2 = buildTarikaDistributeReqPayload('2', idNumber, divisionId);
    console.log('Sending Tarika Distribute Req (prefix 2) Payload:', JSON.stringify(payload2, null, 2));

    const response2 = await apiContext.post(
        'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Tarika_Distribute_Req/',
        { headers: { 'Content-Type': 'application/json' }, data: payload2 }
    );

    if (response2.ok()) {
        capturedDistributeReqResponse2 = await response2.json();
        console.log('Tarika Distribute Req (prefix 2) Response:', JSON.stringify(capturedDistributeReqResponse2, null, 2));
    } else {
        console.error('❌ Tarika Distribute Req prefix 2 failed:', response2.status(), await response2.text());
    }

    console.log('✅ Tarika Distribute Req API - Both calls done!');
}

export function buildTarikaDistributeReqPayload(prefix: string, idNumber: string, divisionId: string) {
    return {
        idNumber: idNumber,
        idType: 1,
        TarikaRequestNumber: `${prefix}-*-ED-${divisionId}`,
    };
}

export function buildTransferFundsResultPayload(
    prefix: string,
    deceasedIdNumber: string,
    divisionId: string,
    socialIds: string[],
    ibans: string[]
) {
    return {
        idNumber: deceasedIdNumber,
        TarikaRequestNumber: `${prefix}-*-ED-${divisionId}`,
        heirs: socialIds.map((id, index) => ({
            idNumber: id,
            idType: "1",
            IBAN: ibans[index] ?? '',
            TRF_Status: 250,
            TRF_amount: 0,
            ErrorCode: "Null",
            ErrorDescription: "Share Transfered!"
        })),
    };
}

export async function triggerTransferFundsResultAPI() {
    const apiContext = await request.newContext();
    const deceasedIdNumber = testData.deceased.idNumber;
    const divisionId = capturedDivisionId!;

    // ── Call 1: prefix "1" ────────────────────────────────────────────────
    const payload1 = buildTransferFundsResultPayload('1', deceasedIdNumber, divisionId, capturedSocialIds, capturedHeirIBANs);
    console.log('Sending Transfer Funds Result (prefix 1) Payload:', JSON.stringify(payload1, null, 2));

    const response1 = await apiContext.post(
        'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Transfer_Funds_result/',
        { headers: { 'Content-Type': 'application/json' }, data: payload1 }
    );

    if (response1.ok()) {
        console.log('Transfer Funds Result (prefix 1) Response:', JSON.stringify(await response1.json(), null, 2));
    } else {
        console.error('❌ Transfer Funds Result prefix 1 failed:', response1.status(), await response1.text());
    }

    // ── Call 2: prefix "2" ────────────────────────────────────────────────
    const payload2 = buildTransferFundsResultPayload('2', deceasedIdNumber, divisionId, capturedSocialIds, capturedHeirIBANs);
    console.log('Sending Transfer Funds Result (prefix 2) Payload:', JSON.stringify(payload2, null, 2));

    const response2 = await apiContext.post(
        'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Transfer_Funds_result/',
        { headers: { 'Content-Type': 'application/json' }, data: payload2 }
    );

    if (response2.ok()) {
        console.log('Transfer Funds Result (prefix 2) Response:', JSON.stringify(await response2.json(), null, 2));
    } else {
        console.error('❌ Transfer Funds Result prefix 2 failed:', response2.status(), await response2.text());
    }

    console.log('✅ Transfer Funds Result API - Both calls done!');
}

export function buildTransferPayload(prefix: string, divisionId: string, portfolioNumber: string, idNumber: string) {
    return {
        model: {
            idNumber: idNumber,
            statusCode: 1,
            TarikaRequestNumber: `${prefix}-*-ED-${divisionId}`,
            assetType: 242,
            investmentPortfolios: [
                {
                    portfolioNumber: portfolioNumber,
                    Status: 1,
                    Companies: [
                        {
                            companyCode: "51289543",
                            transactionStatus: 250
                        }
                    ]
                }
            ],
            InvestmentAsstesSellingAmount: 0,
            IsCompleted: true
        }
    };
}