import { test } from '../utils/Hooks.js';
import { testData } from '../test-data/testData.js';
import { LoginPage } from '../pages/LoginPage.js';
import { EstateListPage } from '../pages/EstateListPage.js';
import { DivisionPage } from '../pages/CashDivision.js';
import * as fs from 'fs';

// ─────────────────────────────────────────
// SHARED FLOW
// ─────────────────────────────────────────

async function runCashDivisionFlow(
    page: any,
    username: string,
    password: string,
    heirName: string,
    isHeir2: boolean = false
) {
    const loginPage    = new LoginPage(page);
    const estatePage   = new EstateListPage(page);
    const divisionPage = new DivisionPage(page);

    // 1. Login
    await loginPage.navigateToSite(testData.url);
    await loginPage.loginWithNafath(username, password);
    console.log(`🚀 Login Passed - ${heirName}!`);

    // 2. Navigate to request
    await estatePage.navigateToRequestDetails(testData.dynamic.requestId);
    console.log('🚀 Request Opened!');

    // 3. Verify page
    await estatePage.verifyRequestDetailsPage(testData.dynamic.requestId);
    console.log('🚀 Page Verified!');

    // 4. Navigate to حصر التركة tab
    await estatePage.navigateToEstateInventoryTab();
    console.log('🚀 حصر التركة Tab Opened!');

    // 5. Navigate to قسمة التركة tab
    await divisionPage.navigateToDivisionTab();
    console.log('🚀 قسمة التركة Tab Opened!');

    if (!isHeir2) {
        // ── HEIR 1 ONLY ──────────────────────────

        // 6. Click بدء القسمة
        await divisionPage.clickStartDivision();
        console.log('🚀 بدء القسمة Clicked!');

        // 7. Accept terms checkbox
        await divisionPage.acceptDivisionTerms();
        console.log('🚀 Terms Accepted!');

        // 8. Click موافق
        await divisionPage.clickConfirmDivision();
        console.log('🚀 Division Confirmed!');

        // 9. Wait for OTP verification
        await divisionPage.waitForOTPVerification();
        console.log('🚀 OTP Verified!');

    } else {
        // ── HEIR 2 ONLY ──────────────────────────

        // 6. Click عرض القسمة
        await divisionPage.clickViewDivision();
        console.log('🚀 عرض القسمة Clicked!');

        // 7. Check approve checkbox
        await divisionPage.checkApproveCheckbox();
        console.log('🚀 Approve Checkbox Checked!');

        // 8. Click approve division
        await divisionPage.clickApproveDivision();
        console.log('🚀 Approve Division Clicked!');
    }

    // ── SHARED FOR BOTH HEIRS ─────────────────

    // 10. Click عرض معلومات الحساب البنكي
    await divisionPage.clickViewBankInfo();
    console.log('🚀 Bank Info Viewed!');

    // 11. Click بدء عملية الاختيار
    await divisionPage.clickStartSelection();
    console.log('🚀 بدء عملية الاختيار Clicked!');

    // 12. Select active account (captures & persists IBAN to file)
    await divisionPage.selectActiveAccount();
    console.log('🚀 Active Account Selected and Saved!');

    // ── HEIR 2 ONLY - Trigger API calls ──
    if (isHeir2) {
        // 13. Send Tarika Fund Transfer Status
        await divisionPage.sendTarikaFundTransferStatusBank();
        console.log('🚀 Tarika Fund Transfer Status Sent!');

        // 14. Send Tarika Distribute Req
        await divisionPage.sendTarikaDistributeReq();
        console.log('🚀 Tarika Distribute Req Sent!');

        // 15. Send Transfer Funds Result
        await divisionPage.sendTransferFundsResult();
        console.log(`🚀 ${heirName} - Cash Division Flow Completed! ✅`);
    }
}

// ─────────────────────────────────────────
// TEST 1 - Heir 1 - Abdulrahman
// ─────────────────────────────────────────
test('Cash Division - Heir 1 - Abdulrahman', async ({ page }) => {
    // Reset shared IBAN file before fresh run
    if (fs.existsSync('test-data/shared-ibans.json')) {
        fs.unlinkSync('test-data/shared-ibans.json');
    }

    await runCashDivisionFlow(
        page,
        testData.login.username,
        testData.login.password,
        'Abdulrahman',
        false
    );
});

// ─────────────────────────────────────────
// TEST 2 - Heir 2 - وليد خالد بن سليمان الشلاش
// ─────────────────────────────────────────
test('Cash Division - Heir 2 - وليد خالد بن سليمان الشلاش', async ({ page }) => {
    await runCashDivisionFlow(
        page,
        testData.heirs[0].username,
        testData.heirs[0].password,
        testData.heirs[0].name,
        true
    );
});