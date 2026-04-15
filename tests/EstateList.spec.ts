import { test } from '../utils/Hooks.js';
import { testData } from '../test-data/testData.js';
import { LoginPage } from '../pages/LoginPage.js';
import { EstateListPage } from '../pages/EstateListPage.js';

test('Mirath Portal - Estate Inventory Cash Flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const estatePage = new EstateListPage(page);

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

    // 5. Start Estate Inventory & confirm
    await estatePage.clickStartEstateInventory();
    console.log('🚀 Estate Inventory Started!');

    // 6. Extract Inheritance ID from URL
    await estatePage.extractInheritance();
    console.log('🚀 Inheritance ID Extracted!');

    // 7. Open Django & Login
    await estatePage.openDjango();
    await estatePage.djangoLogin();
    console.log('🚀 Django Login Done!');

    // 8. Get Estate List ID
    await estatePage.searchAndExtractEstateListID();
    console.log('🚀 Estate List ID Extracted!');

    // 9. Open Inquiry Page
    await estatePage.openInquiry();
    console.log('🚀 Inquiry Page Opened!');

    // 10. Bank Inquiry - Fill & Save
    await estatePage.openBankInquiry();
    console.log('🚀 Bank Inquiry Saved!');

    // 11. Bank Callback API
    await estatePage.bankAccountCallBack();
    console.log('🚀 Bank Callback Done!');

    // 12. Investment Inquiry - Fill & Save
    await estatePage.openInvestmentInquiry();
    console.log('🚀 Investment Inquiry Saved!');

   // 13. Investment Callback API
    await estatePage.investmentAccountCallBack();
    console.log('🚀 Investment Callback Done!');

  // 14. Complete all remaining requested inquiries
    await estatePage.completeRemainingInquiries();
    console.log('🚀 All Remaining Inquiries Completed!');

    // 15. Navigate to Django Admin Inheritance page
    await estatePage.navigateToInheritanceAdmin();
    console.log('🚀 Navigated to Inheritance Admin Page!');

    // 16. Approve Auditor Status
    await estatePage.approveInheritanceAuditorStatus();
    console.log('🚀 Auditor Status Approved!');

    // 17. Complete Heir Inquiries with callbacks
    await estatePage.completeHeirInquiries();
    console.log('🚀 All Heir Inquiries Completed!');

    // 18. Return to Estate Inventory page
    await estatePage.returnToEstateInventory();
    console.log('🚀 Returned to Estate Inventory Page!');
});