import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { testData } from '../test-data/testData.js';
import { ApiHelper, ApprovalPage } from '../pages/apiHelper.js';

test('Approval - Flow', async ({ request }) => {    
    // 1. Initialize Page Objects
    const apiHelper = new ApiHelper(request); 
    console.log("🚀 Starting Test...");
    
    const reqNumber = "108615000"; // Ideal tareeqa: const reqNumber = await heirPage.getRequestNumberFromUI();
    const idNumber = 1000589588; 
    const actionId = 3; 
    await apiHelper.approveRequestViaAPI(reqNumber, idNumber, actionId);

});

test('Approval - Witness 1', async ({ page }) => {    
    // 1. Initialize Page Objects
    const loginPage = new LoginPage(page);
    const approvalPage = new ApprovalPage(page);

    // Login Flow
    await loginPage.navigateToSite(testData.url);
    await loginPage.loginWithNafath(testData.witness1.idNumber, testData.witness1.idNumber);
    console.log("🎉 Witness 1 Login Test Passed!");

    await approvalPage.approveAsWitness();
    console.log("✅ Witness 1 Approval Test Passed!");

});

test('Approval - Witness 2', async ({ page }) => {    
    // 1. Initialize Page Objects
    const loginPage = new LoginPage(page);
    const approvalPage = new ApprovalPage(page);

    // Login Flow
    await loginPage.navigateToSite(testData.url);
    await loginPage.loginWithNafath(testData.witness2.idNumber, testData.witness2.idNumber);
    console.log("🎉 Witness 2 Login Test Passed!");
    
    await approvalPage.approveAsWitness();
    console.log("✅ Witness 2 Approval Test Passed!");
});

test('Approval - Flow 2', async ({ request }) => {    
    // 1. Initialize Page Objects
    const apiHelper = new ApiHelper(request); 
    console.log("🚀 Starting Test...");
    
    const reqNumber = "108615000"; // Ideal tareeqa: const reqNumber = await heirPage.getRequestNumberFromUI();
    const idNumber = 1000589588; 
    const actionId = 5;

    await apiHelper.approveRequestViaAPI(reqNumber, idNumber, actionId);
});