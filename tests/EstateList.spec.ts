import { test } from '@playwright/test';
import { testData } from '../test-data/testData.js';
import { LoginPage } from '../pages/LoginPage.js';
import { EstateListPage } from '../pages/EstateListPage.js';

test('Mirath Portal - Estate List Flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const estatePage = new EstateListPage(page);

    // 1. Login Flow
    await loginPage.navigateToSite(testData.url);
    await loginPage.loginWithNafath(testData.login.username, testData.login.password);
    console.log("🚀 Login Passed!");

    // 2. Navigate to الطلبات & search request
    await estatePage.navigateToRequestDetails('4631826');
    console.log("🚀 Request Details Opened!");

    
    // 3. Verify تفاصيل الطلب page is displayed
    await estatePage.verifyRequestDetailsPage('4631826');
    console.log("🚀 Page Verified!");
    // 4. Navigate to حصر الورثة tab
    await estatePage.navigateToHeirTab();
    console.log("🚀 حصر الورثة Tab Opened!");

    // 5. Navigate to حصر التركة tab
    await estatePage.navigateToEstateInventoryTab();
    console.log("🚀 حصر التركة Tab Opened!");
    // 6. Click بدء حصر التركة  BUTTON 
    await estatePage.clickStartEstateInventory();
    console.log("🚀 بدء حصر التركة Clicked!");
});