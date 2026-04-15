import { Page, expect } from '@playwright/test';
import locators from '../locators/loginLocators.json' with { type: 'json' };
import fs from 'fs';
import path from 'path';
import { testData } from '../test-data/testData.js';

const L = locators.heirDocumentPage;

export class HeirDocumentPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async fillApplicantDetails(mobile: string, expectedName: string) {
        await this.page.getByText(L.applicantSectionHeader).nth(2).waitFor({ state: 'visible', timeout: 10000 });
        console.log("Enter Form Details");
        const dropdown = this.page.locator(L.relationDropdown);
        await expect(dropdown).toBeVisible({ timeout: 10000 });

        const option = this.page.getByRole('option', { name: L.relationOption });
        let dropdownOpened = false;
        for (let attempt = 1; attempt <= 5; attempt++) {
            await dropdown.click({ force: true });
            await this.page.waitForTimeout(500);
            const isOptionVisible = await option.isVisible();
            if (isOptionVisible) {
                console.log(`Dropdown opened successfully on attempt ${attempt}`);
                dropdownOpened = true;
                break;
            }
            console.log(`Dropdown not opened, retrying... (attempt ${attempt}/5)`);
        }
        if (!dropdownOpened) {
            throw new Error('Failed to open #relationToInheritor dropdown after 5 attempts');
        }
        await option.click();

        const mobileField = this.page.getByRole('textbox', { name: L.mobileInput });
        await mobileField.waitFor({ state: 'visible' });
        await mobileField.fill(mobile);

        await this.page.getByRole('radio').nth(1).click();
        await this.page.getByRole('button', { name: L.saveAndContinueButton }).click();

        await expect(this.page.locator('body')).toContainText(L.applicantNameText);
        //await expect(this.page.locator('body')).toContainText(expectedName);
        await this.page.getByRole('button', { name: L.saveAndContinueButton }).click();
    }

    async fillDeceasedDetails(idNumber: string, dob: string, file1: string, file2: string) {
        await this.page.locator(L.idTypeDropdown).click();
        await this.page.getByRole('option', { name: L.nationalIdOption }).click();

        await this.page.getByRole('spinbutton', { name: L.idNumberInput }).fill(idNumber);
        await this.page.getByRole('radio').nth(1).click();
        await this.page.getByRole('combobox', { name: L.dobInput }).fill(dob);
        await this.page.keyboard.press('Escape');

        const fileInputs = this.page.locator('input[type="file"]');
        await fileInputs.first().setInputFiles(file1);
        await this.page.waitForTimeout(5000);
        await fileInputs.nth(1).setInputFiles(file2);
        await this.page.waitForTimeout(5000);

        await this.page.getByRole('button', { name: L.verifyButton }).click();
        await this.page.waitForTimeout(5000);
        await this.page.getByRole('button', { name: L.saveAndContinueButton }).click();
        await this.page.waitForTimeout(2000);
        await this.page.getByRole('button', { name: L.saveAndContinueButton }).click();
    }



    async fillArabicQuestionnaire(overrides: any) {
        console.log("👉 Arabic Form filling started...");

        // --- STEP 1: Bulk Fill ---
        const radioInputs = this.page.locator(L.radioValueNo);
        await radioInputs.first().waitFor({ state: 'attached', timeout: 50000 });
        const radioCount = await radioInputs.count();
        for (let i = 0; i < radioCount; i++) {
            await radioInputs.nth(i).check({ force: true });
        }

        const numberInputs = this.page.locator(L.numberSpinbutton);
        const numberCount = await numberInputs.count();
        for (let i = 0; i < numberCount; i++) {
            await numberInputs.nth(i).click({ force: true });
            await numberInputs.nth(i).fill('0');
        }
        console.log("✅ Default values (0/No) filled.");

        // --- STEP 2: Custom Overrides ---
        console.log("📝 Filling specific Arabic fields...");

        const marriedBefore = this.page.locator(L.marriedBeforeRadio);
        await marriedBefore.check({ force: true });
        console.log("✅ Married Before: نعم");

        const maleChildrenInput = this.page.locator(L.maleChildrenInput);
        await maleChildrenInput.click({ force: true });
        await maleChildrenInput.fill(overrides.maleChildren);
        console.log(`✅ Living Male Children: ${overrides.maleChildren}`);

        console.log("🎉 Form completely filled according to requirements!");
        await this.page.waitForTimeout(2000);

        await this.page.getByRole('button', { name: L.calculateHeirsButton }).click();
        await this.page.getByRole('button', { name: L.saveAndContinueButton }).click();
    }

    async handleHeirsSection() {
        await this.page.getByRole('button', { name: L.skipButton }).click();

        // --- COMMENTED HEIRS CODE PRESERVED FOR FUTURE USE ---
        /*
        await this.page.getByRole('button', { name: 'إضافة وارث آخر' }).click();
        await this.page.waitForTimeout(1000);
        await this.page.getByRole('button', { name: 'إضافة وارث اخر' }).click();
        await this.page.locator(L.heirIdTypeDropdown).click();
        await this.page.getByRole('option', { name: L.nationalIdOption }).click();
        await this.page.getByRole('spinbutton', { name: L.idNumberInput }).fill('1083295194');
        await this.page.getByRole('radio').nth(1).click();
        await this.page.getByRole('combobox', { name: L.dobInput }).fill('1993/06/11');
        await this.page.getByRole('button', { name: L.verifyButton }).click();
        await this.page.getByRole('button', { name: 'إضافة', exact: true }).click();
        ... (and so on for Heirs 3, 4, 5) ...
        */

        await this.page.getByRole('checkbox').click();
        await this.page.getByRole('button', { name: L.saveAndContinueButton }).click();
    }

    async fillWitnesses(w1: any, w2: any) {
        // Witness 1
        await this.page.locator(L.relationDropdown).click();
        await this.page.getByRole('option', { name: L.witnessRelationOption, exact: true }).click();
        await this.page.getByRole('textbox', { name: L.mobileInput }).fill(w1.mobile);
        await this.page.locator(L.idTypeDropdown).click();
        await this.page.getByRole('option', { name: L.nationalIdOption }).click();
        await this.page.getByRole('spinbutton', { name: L.idNumberInput }).fill(w1.idNumber);
        await this.page.getByRole('radio').nth(1).click();
        await this.page.getByRole('combobox', { name: L.dobInput }).fill(w1.dob);
        await this.page.keyboard.press('Escape');
        await this.page.getByRole('button', { name: L.verifyButton }).click();
        await this.page.waitForTimeout(1000);

        // Witness 2
        await this.page.locator(L.relationDropdown).click();
        await this.page.getByRole('option', { name: L.witnessRelationOption, exact: true }).click();
        await this.page.getByRole('textbox', { name: L.mobileInput }).fill(w2.mobile);
        await this.page.locator(L.idTypeDropdown).click();
        await this.page.getByRole('option', { name: L.nationalIdOption }).click();
        await this.page.getByRole('spinbutton', { name: L.idNumberInput }).fill(w2.idNumber);
        await this.page.getByRole('radio').nth(1).click();
        await this.page.getByRole('combobox', { name: L.dobInput }).fill(w2.dob);
        await this.page.keyboard.press('Escape');
        await this.page.getByRole('button', { name: L.verifyButton }).click();
        await this.page.waitForTimeout(1000);

        // Final Submit
        await this.page.getByRole('button', { name: L.saveAndContinueButton }).click();
        await this.page.waitForTimeout(1000);
        await this.page.getByRole('button', { name: L.saveAndContinueButton }).click();

        // Wait for success popup and extract Application No.
        const successPopup = this.page.locator('div').filter({ hasText: L.successPopupText }).nth(2);
        await expect(successPopup).toBeVisible({ timeout: 45000 });

        const popupText = await successPopup.textContent();
        const applicationNoMatch = popupText?.match(L.applicationNoPattern);
        const applicationNo = applicationNoMatch ? applicationNoMatch[1] : '';

        console.log('✅ Success popup appeared with Application No.:', applicationNo);

        // Update the dynamic.requestId with the new application number
        testData.dynamic.requestId = applicationNo;
        // Ensure correct path to testData.js
        const testDataPath = path.join(process.cwd(), 'test-data', 'testData.ts');
        // Write the updated content back to testData.js
        fs.writeFileSync(testDataPath, `export const testData = ${JSON.stringify(testData, null, 2)};`, 'utf8');
        console.log('✅ Request ID saved to testData.js:', applicationNo);
        // Optionally set it as an environment variable
        process.env.REQUEST_ID = applicationNo;
        return applicationNo;
    }
}
