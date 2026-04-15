import { test } from '../utils/Hooks.js';
import { testData } from '../test-data/testData.js';
import { LoginPage } from '../pages/LoginPage.js';
import { EstateListPage } from '../pages/EstateListPage.js';
import { InvestmentDivisionPage } from '../pages/InvestmentDivision.js';

// ─────────────────────────────────────────
// SHARED FLOW
// ─────────────────────────────────────────

async function runInvestmentDivisionFlow(
    page: any,
    username: string,
    password: string,
    heirName: string,
    isHeir2: boolean = false
) {
    const loginPage = new LoginPage(page);
    const estatePage = new EstateListPage(page);
    const investmentDivisionPage = new InvestmentDivisionPage(page);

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
    await investmentDivisionPage.navigateToDivisionTab();
    console.log('🚀 قسمة التركة Tab Opened!');

    if (!isHeir2) {
        // ── HEIR 1 ONLY ──────────────────────────

        // 6. Click عرض ألأصول button
        await investmentDivisionPage.clickViewAssets();
        console.log('🚀 عرض ألأصول Button Clicked!');

        // 7. Select بيع الموجودات الاستثمارية card
        await investmentDivisionPage.selectSellAssetsCard();
        console.log('🚀 بيع الموجودات الاستثمارية Card Selected!');

        // 8. Check agreement checkbox
        await investmentDivisionPage.checkAgreementCheckbox();
        console.log('🚀 Agreement Checkbox Checked!');

        // 9. Click بدء القسمة button
        await investmentDivisionPage.clickStartDivision();
        console.log('🚀 بدء القسمة Button Clicked!');

    } else {
        // ── HEIR 2 ONLY ──────────────────────────

        // 6. Click عرض القسمة button
        await investmentDivisionPage.clickViewDivision();
        console.log('🚀 عرض القسمة Button Clicked!');
    }

    // ── SHARED FOR BOTH HEIRS ─────────────────

    // 10. Check approve checkbox
    await investmentDivisionPage.checkApproveCheckbox();
    console.log('🚀 Approve Checkbox Checked!');

    // 11. Click الموافقة على القسمة & capture API
    await investmentDivisionPage.clickApproveDivisionAndCaptureAPI();
    console.log('🚀 الموافقة على القسمة Clicked & API Validated!');

    // 12. Click عرض معلومات المحفظة الاستثمارية on popup
    await investmentDivisionPage.clickViewPortfolioInfo();
    console.log('🚀 عرض معلومات المحفظة الاستثمارية Clicked!');

    // 13. Click بدء عملية الاختيار
    await investmentDivisionPage.clickStartSelection();
    console.log('🚀 بدء عملية الاختيار Clicked!');

    // 14. Click اختيار الحساب
    await investmentDivisionPage.clickSelectAccount();
    console.log('🚀 اختيار الحساب Clicked!');

    // 15. Select first active bank account
    await investmentDivisionPage.selectFirstActiveBankAccount();
    console.log('🚀 Active Bank Account Selected!');

    // 16. Click حفظ on main page
    await investmentDivisionPage.clickSaveMainPage();
    console.log('🚀 حفظ Clicked on Main Page!');

    // 17. Click حفظ on confirmation popup
    await investmentDivisionPage.clickSaveConfirmationPopup();
    console.log(`🚀 ${heirName} - Division Flow Completed! ✅`);

    // ── HEIR 2 ONLY - Trigger API calls ──
    if (isHeir2) {
        // 18. Trigger Transfer Tarika Funds API
        await investmentDivisionPage.triggerTransferTarikaFundsAPI();
        console.log('🚀 Transfer Tarika Funds API Done!');

        // 19. Trigger Tarika Distribute Req API
        await investmentDivisionPage.triggerTarikaDistributeReqAPI();
        console.log('🚀 Tarika Distribute Req API Done!');

        // 20. Trigger Transfer Funds Result API
        await investmentDivisionPage.triggerTransferFundsResultAPI();
        console.log('🚀 Transfer Funds Result API Done!');
    }
}

// ─────────────────────────────────────────
// TEST 1 - Heir 1 - Abdulrahman
// ─────────────────────────────────────────
test('Investment Division - Heir 1 - Abdulrahman', async ({ page }) => {
    await runInvestmentDivisionFlow(
        page,
        testData.login.username,
        testData.login.password,
        'Abdulrahman',
        false  // ← No API call
    );
});

// ─────────────────────────────────────────
// TEST 2 - Heir 2 - وليد خالد بن سليمان الشلاش
// ─────────────────────────────────────────
test('Investment Division - Heir 2 - وليد خالد بن سليمان الشلاش', async ({ page }) => {
    await runInvestmentDivisionFlow(
        page,
        testData.heirs[0].username,
        testData.heirs[0].password,
        testData.heirs[0].name,
        true   // ← Triggers API at end
    );
});