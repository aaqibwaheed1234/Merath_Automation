import { test } from '../utils/Hooks.js';
import { testData } from '../test-data/testData.js';
import { LoginPage } from '../pages/LoginPage.js';
import { EstateListPage } from '../pages/EstateListPage.js';
import { DivisionPage } from '../pages/CashDivision.js';
test('Mirath Portal - Division Flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const estatePage = new EstateListPage(page);
    const divisionPage = new DivisionPage(page);

    // 1. Login
    await loginPage.navigateToSite(testData.url);
    await loginPage.loginWithNafath(testData.login.username, testData.login.password);
    console.log('🚀 Login Passed!');

    // 2. Navigate to الطلبات & search & open request
    await estatePage.navigateToRequestDetails(testData.dynamic.requestId);
    console.log('🚀 Request Opened!');

    // 3. Verify page
    await estatePage.verifyRequestDetailsPage(testData.dynamic.requestId);
    console.log('🚀 Page Verified!');

    // 4. Navigate to حصر التركة tab
    await estatePage.navigateToEstateInventoryTab();
    console.log('🚀 حصر التركة Tab Opened!');

    // ─────────────────────────────────────────
    // DIVISION STEPS
    // ─────────────────────────────────────────

    // 5. Navigate to قسمة التركة tab
    await divisionPage.navigateToDivisionTab();
    console.log('🚀 قسمة التركة Tab Opened!');

    // 6. Click بدء القسمة & confirm popup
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

    // 10. Click عرض معلومات الحساب البنكي
    await divisionPage.clickViewBankInfo();
    console.log('🚀 Bank Info Viewed!');

    // 11. Click بدء عملية الاختيار
    await divisionPage.clickStartSelection();
    console.log('🚀 بدء عملية الاختيار Clicked!');

    // 12. Select active account and save (extracts tarikaRequestNumber + ibanList)
    await divisionPage.selectActiveAccount();
    console.log('🚀 Active Account Selected and Saved!');

    // 13. Send Tarika Fund Transfer Status for Bank
    await divisionPage.sendTarikaFundTransferStatusBank();
    console.log('🚀 Tarika Fund Transfer Status Sent!');

    // 14. Send Tarika Distribute Req
    await divisionPage.sendTarikaDistributeReq();
    console.log('🚀 Tarika Distribute Req Sent!');

    // 15. Send Transfer Funds Result
    await divisionPage.sendTransferFundsResult();
    console.log('🚀 Transfer Funds Result Sent!');

});