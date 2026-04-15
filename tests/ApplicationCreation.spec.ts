// import { test } from '@playwright/test';
import { testData } from '../test-data/testData.js';
import { LoginPage } from '../pages/LoginPage.js';
import { HeirDocumentPage } from '../pages/HeirDocumentPage.js';
import { test } from '../utils/Hooks.js';

test('Mirath Portal - E2E Flow', async ({ page }) => {    
    // 1. Initialize Page Objects
    const loginPage = new LoginPage(page);
    const heirPage = new HeirDocumentPage(page);

    console.log("🚀 Starting Test...");

    // 2. Login Flow
    await loginPage.navigateToSite(testData.url);
    await loginPage.loginWithNafath(testData.login.username, testData.login.password);
    console.log("🎉 Login Test Passed!");

    // 3. Navigation
    await loginPage.navigateToHeirService();

    // 4. Fill Applicant & Deceased
    await heirPage.fillApplicantDetails(testData.applicant.mobile, testData.applicant.expectedName);
    await heirPage.fillDeceasedDetails(
        testData.deceased.idNumber, 
        testData.deceased.dob, 
        testData.deceased.file1Path, 
        testData.deceased.file2Path
    );

    // 5. Fill Questionnaire (Bulk + Overrides)
    await heirPage.fillArabicQuestionnaire(testData.formOverrides);

    // 6. Handle Heirs (Currently Skipping, but code is preserved inside the function)
    await heirPage.handleHeirsSection();

    // 7. Witnesses & Final Submit
    const applicationNo = await heirPage.fillWitnesses(testData.witness1, testData.witness2);
    testData.dynamic.requestId = applicationNo;
    console.log('Stored Application No.:', applicationNo);

    console.log("🏁 Test Execution Completed Successfully!");
    await page.waitForTimeout(10000);
});
