    import { Page, request, expect } from '@playwright/test';
    import { smartClick } from '../utils/smartActions.js';
    import { testData } from '../test-data/testData.js';
    import test from 'node:test';

    let inheritanceId: string = '';
    let tarikaRequestNumber: string = '';
    let ibanList: string[] = [];
    let warithId: string = '';

    export class DivisionPage {
        page: Page;

        constructor(page: Page) {
            this.page = page;
        }

        // ─────────────────────────────────────────
        // DIVISION 
        // ─────────────────────────────────────────

        async navigateToDivisionTab() {
            await this.page.locator('div.tab-title', { hasText: 'قسمة التركة' }).click();
            await this.page.waitForTimeout(2000);
            console.log('✅ Navigated to قسمة التركة tab!');
        }

        async clickStartDivision() {
            await smartClick(this.page, this.page.locator('button.p-button-primary', { hasText: 'بدء القسمة' }));
            await this.page.waitForTimeout(2000);
            console.log('✅ Clicked بدء القسمة!');

            // Confirm popup
            await this.page.locator('span.p-button-label', { hasText: 'بدء القسمة' }).click();
            await this.page.waitForTimeout(2000);
            console.log('✅ Confirmed بدء القسمة popup!');
        }

        async acceptDivisionTerms() {
            await this.page.locator('input[type="checkbox"]').scrollIntoViewIfNeeded();
            await this.page.locator('input[type="checkbox"]').click();
            await this.page.waitForTimeout(2000);
            console.log('✅ Checked إقرار وتعهد checkbox!');
        }

        async clickConfirmDivision() {
            await this.page.locator('span.p-button-label', { hasText: /^موافق$/ }).click();
            await this.page.waitForTimeout(2000);
            console.log('✅ Clicked موافق!');
        }

        async waitForOTPVerification() {
            await this.page.waitForTimeout(15000);
            console.log('✅ OTP Verified automatically!');
        }

        async clickViewBankInfo() {
            await this.page.locator('span.p-button-label', { hasText: 'عرض معلومات الحساب البنكي' }).click();
            await this.page.waitForTimeout(2000);
            console.log('✅ Clicked عرض معلومات الحساب البنكي!');
        }

    async clickStartSelection() {
        await this.page.getByRole('button', { name: 'بدء عملية الاختيار', exact: true }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked بدء عملية الاختيار!');
    }

        async extractInheritance() {
            const url = this.page.url();
            const match = url.match(/\/order\/([a-f0-9\-]+)/);
            if (match && match[1]) {
                inheritanceId = match[1];
                console.log(`✅ Inheritance ID extracted: ${inheritanceId}`);
            } else {
                throw new Error('❌ Inheritance ID not found in URL.');
            }
        }

    async selectActiveAccount() {
        // Click اختيار الحساب button
        await smartClick(this.page, this.page.locator('button', { hasText: 'اختيار الحساب' }));
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked اختيار الحساب!');

        // Select the radio button next to نشط status account
        const activeRow = this.page.locator('div.border-green-500.rounded-full').last();
        await activeRow.click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Selected نشط account!');

        // Click حفظ
        await this.page.locator('span.p-button-label', { hasText: 'حفظ' }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked حفظ!');


        const response = await this.page.waitForResponse(res =>
    res.url().includes(`/api/v1/cash-division/${inheritanceId}`) && res.status() === 200
    );

    const responseBody = await response.json();

    // Extract division_id as tarikaRequestNumber
    tarikaRequestNumber = responseBody?.result?.[0]?.estate_division?.division_id ?? '';
    console.log(`✅ tarikaRequestNumber (division_id): ${tarikaRequestNumber}`);

    // Extract all IBANs from account_list
    const accountList = responseBody?.result?.[0]?.account_list ?? [];
    ibanList = accountList.map((acc: any) => acc.iban);
    console.log(`✅ IBANs found (${ibanList.length}):`, ibanList);
    }


    // ------- sendTarikaFundTransferStatusBank -------

    async sendTarikaFundTransferStatusBank() {
        const apiContext = await request.newContext();

        const requestBody = {
            model: {
                idNumber: testData.deceased.idNumber,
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

        console.log('Sending Tarika Fund Transfer Status Payload:', JSON.stringify(requestBody, null, 2));

        const response = await apiContext.post(
            'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Transfer_Tarika_Funds_Status/',
            {
                headers: {
                    'Content-Type': 'application/json',
                    'tarekat-billing-intg': '',
                },
                data: requestBody, // ✅ FIXED
            }
        );

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('Full Tarika Fund Transfer Status Response:', JSON.stringify(responseBody, null, 2));
            return responseBody;
        } else {
            console.error('Failed to send Tarika Fund Transfer Status:', response.status(), await response.text());
            return null;
        }
    }

        async sendTarikaDistributeReq() {
            const apiContext = await request.newContext();

            const requestBody = {
                idNumber: testData.deceased.idNumber,
                idType: 1,
                TarikaRequestNumber: tarikaRequestNumber,
            };

            console.log('Sending Tarika Distribute Req Payload:', JSON.stringify(requestBody, null, 2));

            const response = await apiContext.post(
                'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Tarika_Distribute_Req/',
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'tarekat-billing-intg': '',
                    },
                    data: requestBody,
                }
            );

            if (response.ok()) {
                const responseBody = await response.json();
                console.log('Full Tarika Distribute Req Response:', JSON.stringify(responseBody, null, 2));
                warithId = responseBody?.result?.WarithList?.[0]?.id ?? '';
                console.log(`✅ Warith ID stored: ${warithId}`);
                return responseBody;
            } else {
                console.error('Failed to send Tarika Distribute Req:', response.status(), await response.text());
                return null;
            }
        }

        async sendTransferFundsResult() {
            const apiContext = await request.newContext();

            const requestBody = {
                idNumber: testData.deceased.idNumber,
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

            console.log('Sending Transfer Funds Result Payload:', JSON.stringify(requestBody, null, 2));

            const response = await apiContext.post(
                'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Transfer_Funds_result/',
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'tarekat-billing-intg': '',
                    },
                    data: requestBody,
                }
            );

            if (response.ok()) {
                const responseBody = await response.json();
                console.log('Full Transfer Funds Result Response:', JSON.stringify(responseBody, null, 2));
                return responseBody;
            } else {
                console.error('Failed to send Transfer Funds Result:', response.status(), await response.text());
                return null;
            }
        }

    }