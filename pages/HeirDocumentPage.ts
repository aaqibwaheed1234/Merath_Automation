import { Page, expect } from '@playwright/test';

export class HeirDocumentPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async fillApplicantDetails(mobile: string, expectedName: string) {
        await this.page.getByText('بيانات مقدم الطلب').nth(2).waitFor({ state: 'visible', timeout: 10000 });
        console.log("Enter Form Details");
        const dropdown = this.page.locator('#relationToInheritor');
        await expect(dropdown).toBeVisible({ timeout: 10000 });

        const option = this.page.getByRole('option', { name: 'أصالة عن نفسه' });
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

        const mobileField = this.page.getByRole('textbox', { name: 'رقم الجوال' });
        await mobileField.waitFor({ state: 'visible' });
        await mobileField.fill(mobile);

        await this.page.getByRole('radio').nth(1).click();
        await this.page.getByRole('button', { name: 'حفظ ومتابعة' }).click();

        await expect(this.page.locator('body')).toContainText('اسم مقدم الطلب'); 
        //await expect(this.page.locator('body')).toContainText(expectedName);
        await this.page.getByRole('button', { name: 'حفظ ومتابعة' }).click();
    }

    async fillDeceasedDetails(idNumber: string, dob: string, file1: string, file2: string) {
        await this.page.locator('#idType').click();
        await this.page.getByRole('option', { name: 'هوية وطنية' }).click();

        await this.page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill(idNumber);
        await this.page.getByRole('radio').nth(1).click();
        await this.page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill(dob);
        await this.page.keyboard.press('Escape');

        const fileInputs = this.page.locator('input[type="file"]');
        await fileInputs.first().setInputFiles(file1);
        await this.page.waitForTimeout(5000);
        await fileInputs.nth(1).setInputFiles(file2);
        await this.page.waitForTimeout(5000);

        await this.page.getByRole('button', { name: 'تحقق' }).click();
        await this.page.waitForTimeout(5000);
        await this.page.getByRole('button', { name: 'حفظ ومتابعة' }).click();
        await this.page.waitForTimeout(2000);
        await this.page.getByRole('button', { name: 'حفظ ومتابعة' }).click();

    }

    // async fillArabicQuestionnaire(overrides: any) {
    //     console.log("👉 Arabic Form filling started...");

    //     // --- STEP 1: Bulk Fill (Sab ko No/0 kar dein) ---
    //     const radioInputs = this.page.locator('input[type="radio"][value="0"]');
    //     await radioInputs.first().waitFor({ state: 'attached', timeout: 50000 });
    //     const radioCount = await radioInputs.count();
    //     for (let i = 0; i < radioCount; i++) {
    //         await radioInputs.nth(i).check({ force: true });
    //     }

    //     const numberInputs = this.page.locator('input[role="spinbutton"]');
    //     const numberCount = await numberInputs.count();
    //     for (let i = 0; i < numberCount; i++) {
    //         await numberInputs.nth(i).click({ force: true });
    //         await numberInputs.nth(i).fill('0');
    //     }
    //     console.log("✅ Default values (0/No) filled.");

    //     // --- STEP 2: Custom Overrides ---
    //     console.log("📝 Filling specific Arabic fields...");

    //     // Married Before
    //     const marriedBefore = this.page.locator('input[name="42"][value="1"]');
    //     await marriedBefore.check({ force: true });
    //     console.log("✅ Married Before: نعم");

    //     // // Number of wives
    //     // const wivesInput = this.page.locator('span[id="10"] input');
    //     // await wivesInput.click({ force: true }); 
    //     // await wivesInput.fill(overrides.wives);
    //     // console.log(`✅ Number of Wives: ${overrides.wives}`);

    //     // Male Children
    //     const maleChildrenInput = this.page.locator('span[id="11"] input');
    //     await maleChildrenInput.click({ force: true });
    //     await maleChildrenInput.fill(overrides.maleChildren);
    //     console.log(`✅ Living Male Children: ${overrides.maleChildren}`);

    //     // // Female Children
    //     // const femaleChildrenInput = this.page.locator('span[id="12"] input');
    //     // await femaleChildrenInput.click({ force: true });
    //     // await femaleChildrenInput.fill(overrides.femaleChildren);
    //     // console.log(`✅ Living Female Children: ${overrides.femaleChildren}`);

    //     console.log("🎉 Form completely filled according to requirements!");
    //     await this.page.waitForTimeout(2000);

    //     await this.page.getByRole('button', { name: 'احسب عدد الورثة' }).click();
    //     await this.page.getByRole('button', { name: 'حفظ ومتابعة' }).click();
    // }

    async fillArabicQuestionnaire(overrides: any) {
    console.log("👉 Arabic Form filling started...");

    await this.page.locator('input[type="radio"][value="0"]')
        .first()
        .waitFor({ state: 'attached', timeout: 50000 });

    // ── STEP 1: Fill all radios dynamically from testData ──
    console.log("📝 Filling radio buttons...");
    for (const [name, value] of Object.entries(overrides.radios)) {
        const radio = this.page.locator(`input[type="radio"][name="${name}"][value="${value}"]`);
        const isVisible = await radio.isVisible().catch(() => false);
        if (isVisible) {
            await radio.check({ force: true });
            console.log(`✅ Radio [name="${name}"] = ${value}`);
        } else {
            console.log(`⚠️ Radio [name="${name}"] not visible, skipping.`);
        }
    }

    // ── STEP 2: Fill all number inputs dynamically from testData ──
    console.log("📝 Filling number inputs...");
    for (const [id, value] of Object.entries(overrides.numbers)) {
        const input = this.page.locator(`span[id="${id}"] input`);
        const isVisible = await input.isVisible().catch(() => false);
        if (isVisible) {
            await input.click({ force: true });
            await input.fill(value as string);
            console.log(`✅ Number input [id="${id}"] = ${value}`);
        } else {
            console.log(`⚠️ Number input [id="${id}"] not visible, skipping.`);
        }
    }

    console.log("🎉 Form completely filled dynamically!");
    await this.page.waitForTimeout(2000);

    await this.page.getByRole('button', { name: 'احسب عدد الورثة' }).click();
    await this.page.getByRole('button', { name: 'حفظ ومتابعة' }).click();
}

    async handleHeirsSection() {
        await this.page.getByRole('button', { name: 'تخطي' }).click(); // Skip button

        // --- COMMENTED HEIRS CODE PRESERVED FOR FUTURE USE ---
        /*
        //Add Heir #1
        await this.page.getByRole('button', { name: 'إضافة وارث آخر' }).click();
        await this.page.waitForTimeout(1000);
        await this.page.getByRole('button', { name: 'إضافة وارث اخر' }).click();
        await this.page.locator('#heirIdType').click();
        await this.page.getByRole('option', { name: 'هوية وطنية' }).click();
        await this.page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill('1083295194');
        await this.page.getByRole('radio').nth(1).click();
        await this.page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill('1993/06/11');
        await this.page.getByRole('button', { name: 'تحقق' }).click();
        await this.page.getByRole('button', { name: 'إضافة', exact: true }).click();

        //Add Heir #2
        await this.page.waitForTimeout(1000);
        await this.page.getByRole('button', { name: 'إضافة وارث اخر' }).click();
        await this.page.locator('#heirIdType').click();
        await this.page.getByRole('option', { name: 'هوية وطنية' }).click();
        await this.page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill('1082986272');
        ... (and so on for Heirs 3, 4, 5) ...
        */

        await this.page.getByRole('checkbox').click();
        await this.page.getByRole('button', { name: 'حفظ ومتابعة' }).click();
    }

    async fillWitnesses(w1: any, w2: any) {
        // Witness 1
        await this.page.locator('#relationToInheritor').click();
        await this.page.getByRole('option', { name: 'ابن العمة الشقيقة', exact: true }).click();
        await this.page.getByRole('textbox', { name: 'رقم الجوال' }).fill(w1.mobile);
        await this.page.locator('#idType').click();
        await this.page.getByRole('option', { name: 'هوية وطنية' }).click();
        await this.page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill(w1.idNumber);
        await this.page.getByRole('radio').nth(1).click();
        await this.page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill(w1.dob);
        await this.page.keyboard.press('Escape');
        await this.page.getByRole('button', { name: 'تحقق' }).click();
        await this.page.waitForTimeout(1000);

        // Witness 2
        await this.page.locator('#relationToInheritor').click();
        await this.page.getByRole('option', { name: 'ابن العمة الشقيقة', exact: true }).click();
        await this.page.getByRole('textbox', { name: 'رقم الجوال' }).fill(w2.mobile);
        await this.page.locator('#idType').click();
        await this.page.getByRole('option', { name: 'هوية وطنية' }).click();
        await this.page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill(w2.idNumber);
        await this.page.getByRole('radio').nth(1).click();
        await this.page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill(w2.dob);
        await this.page.keyboard.press('Escape');
        await this.page.getByRole('button', { name: 'تحقق' }).click();
        await this.page.waitForTimeout(1000);

        // Final Submit
        await this.page.getByRole('button', { name: 'حفظ ومتابعة' }).click();
        await this.page.waitForTimeout(1000);
        await this.page.getByRole('button', { name: 'حفظ ومتابعة' }).click();

        // Wait for success popup and extract Application No.
        const successPopup = this.page.locator('div').filter({ hasText: 'تم إرسال الطلب بنجاح' }).nth(2);
        await expect(successPopup).toBeVisible({ timeout: 45000 });

        const popupText = await successPopup.textContent();
        const applicationNoMatch = popupText?.match(/رقم:\s*(\d+)/);
        const applicationNo = applicationNoMatch ? applicationNoMatch[1] : '';

        console.log('✅ Success popup appeared with Application No.:', applicationNo);

        return applicationNo;
    }
}