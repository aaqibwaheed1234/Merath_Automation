import { testData } from '../test-data/testData.js';

// ─────────────────────────────────────────
// API URLS
// ─────────────────────────────────────────
export const API_URLS = {
    bankAccountCallback:     `${testData.apiUrl}/api/v1/callback/bank-account`,
    investmentCallback:      `${testData.apiUrl}/api/v1/callback/cma-inquiry`,
    heirBankAccountCallback: `${testData.apiUrl}/api/v1/callback/heir-bank-account`,
    djangoAdmin:             `${testData.apiUrl}/admin/login/?next=/admin/`,
    estatesList:             `${testData.apiUrl}/admin/estates_list/estateslist/`,
    inquiryList:             `${testData.apiUrl}/admin/estates_list/inquiry/`,
    heirInquiry:             `${testData.apiUrl}/admin/heirs_list/heirinquiry/?all=`,
};

// ─────────────────────────────────────────
// BANK ACCOUNT CALLBACK
// ─────────────────────────────────────────
export function getBankAccountCallbackBody(nafithNum: string, msgUID: string) {
    return {
        Envelope: {
            Header: {
                MsgHdrRq: {
                    MsgUID: '24000226544656-S20240729091810',
                    Cnfd: '0',
                    PID: '10100',
                    CRN: msgUID,
                    Status: 'S0000000',
                    SRN: nafithNum,
                    MsgDtTm: '2024-07-29T09:18:10',
                    ChID: 'B2B',
                },
            },
            Body: {
                RPGetBalsInfoCallBackRq: {
                    FIRsGetBalsInfo: [
                        {
                            AcctsList: {
                                AccInfo: [{
                                    AccStatus: '01',
                                    PrdUsrsList: {
                                        UsrInfo: [{
                                            Name: 'احمد بن حسن بن حسن الشاقر',
                                            Id: '1986789880',
                                            UsrType: '01',
                                            IdType: '1',
                                        }],
                                    },
                                    AvailBal: '1000',
                                    AccNum: '720000002011032020111',
                                    TotBal: '0.57',
                                    JntAcc: 'n',
                                    IBAN: 'SA5720000002011032020111',
                                    AccType: 'حساب جاري',
                                    AccCur: '1',
                                    BalDt: '2024-07-29',
                                }],
                            },
                            FIRsStatus: 'S0000000',
                            FICode: '6',
                        },
                        {
                            AcctsList: {
                                AccInfo: [{
                                    AccStatus: '01',
                                    PrdUsrsList: {
                                        UsrInfo: [{
                                            Name: 'احمد بن حسن بن حسن الشاقر',
                                            Id: '1986789880',
                                            UsrType: '01',
                                            IdType: '1',
                                        }],
                                    },
                                    AvailBal: '30000',
                                    AccNum: '20000002011032020112',
                                    TotBal: '80000',
                                    JntAcc: 'n',
                                    IBAN: 'SA5720000002011032020112',
                                    AccType: 'حساب جاري',
                                    AccCur: '1',
                                    BalDt: '2024-07-29',
                                }],
                            },
                            FIRsStatus: 'S0000000',
                            FICode: '1',
                        },
                        {
                            AcctsList: {
                                AccInfo: [{
                                    AccStatus: '01',
                                    PrdUsrsList: {
                                        UsrInfo: [{
                                            Name: 'احمد بن حسن بن حسن الشاقر',
                                            Id: '1986789880',
                                            UsrType: '01',
                                            IdType: '1',
                                        }],
                                    },
                                    AvailBal: '0.57',
                                    AccNum: '000002011032020113',
                                    TotBal: '0.57',
                                    JntAcc: 'n',
                                    IBAN: 'SA5720000002011032020113',
                                    AccType: 'حساب جاري',
                                    AccCur: '1',
                                    BalDt: '2024-07-29',
                                }],
                            },
                            FIRsStatus: 'S0000000',
                            FICode: '1',
                        },
                    ],
                },
            },
        },
    };
}

// ─────────────────────────────────────────
// INVESTMENT CALLBACK
// ─────────────────────────────────────────
export function getInvestmentCallbackBody(nafithNum: string, msgUID: string) {
    return {
        Envelope: {
            Header: {
                SOAPHeader: {
                    AuthenticationKey: 'test',
                    ServiceKey: 'NULL',
                    Parameters: [
                        {
                            Name: 'MsgId',
                            Value: '106-1-11e80ffb-9bfc-4c73-b558-20b39bfbbd65',
                        },
                    ],
                    SourceID: '9000',
                    SourceName: 'CMA',
                },
            },
            Body: {
                Result: {
                    NafithNumber: nafithNum,
                    ReplyStatus: '2',
                    ReplyDate: '2025-12-05',
                    InquiryReplies: [
                        {
                            APNumber: '145',
                            ReplyDate: '2025-12-03',
                            HasRestrictions: 'false',
                            InvestmentAccounts: [
                                {
                                    AccountNumber: '198269',
                                    AccountBalance: '0.00',
                                },
                            ],
                        },
                    ],
                },
            },
        },
    };
}

// ─────────────────────────────────────────
// HEIR BANK ACCOUNT CALLBACK
// ─────────────────────────────────────────
export function getHeirBankCallbackBody(
    nafithNum: string,
    msgUID: string,
    iban1: string, accNum1: string,
    iban2: string, accNum2: string,
    iban3: string, accNum3: string
) {
    return {
        Envelope: {
            Header: {
                MsgHdrRq: {
                    ChID: 'B2B',
                    SRN: nafithNum,
                    Status: 'S0000000',
                    MsgUID: '25000146954782-S20250206001131',
                    MsgDtTm: '2025-02-06T00:11:31',
                    PID: '10100',
                    CRN: msgUID,
                },
            },
            Body: {
                RPGetAcctsInfoCallBackRq: {
                    FIRsGetAcctsInfo: [
                        {
                            FIRsStatus: 'S0000000',
                            FICode: '6',
                            AcctsList: {
                                AccInfo: [
                                    {
                                        IBAN: iban1,
                                        AccType: 'حساب جاري',
                                        PrdUsrsList: {
                                            UsrInfo: [{
                                                Name: 'وريث',
                                                UsrType: '01',
                                                Id: '1082986272',
                                                IdType: '1',
                                            }],
                                        },
                                        AccStatus: '01',
                                        OpnDt: '2006-01-24',
                                        AccNum: accNum1,
                                        AccCur: '1',
                                        JntAcc: 'n',
                                    },
                                    {
                                        IBAN: iban2,
                                        AccType: 'حساب جاري',
                                        PrdUsrsList: {
                                            UsrInfo: [{
                                                Name: 'وريث',
                                                UsrType: '01',
                                                Id: '1082986272',
                                                IdType: '1',
                                            }],
                                        },
                                        AccStatus: '02',
                                        OpnDt: '2006-01-24',
                                        AccNum: accNum2,
                                        AccCur: '1',
                                        JntAcc: 'n',
                                    },
                                    {
                                        IBAN: iban3,
                                        AccType: 'حساب جاري',
                                        PrdUsrsList: {
                                            UsrInfo: [{
                                                Name: 'وريث',
                                                UsrType: '01',
                                                Id: '1082986272',
                                                IdType: '1',
                                            }],
                                        },
                                        AccStatus: '02',
                                        OpnDt: '1998-03-11',
                                        AccNum: accNum3,
                                        AccCur: '1',
                                        JntAcc: 'n',
                                    },
                                ],
                            },
                        },
                    ],
                },
            },
        },
    };
}