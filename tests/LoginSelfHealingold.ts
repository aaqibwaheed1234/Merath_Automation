import { test, expect } from '@playwright/test';
import { smartClick, smartFill } from '../utils/smartActions.js'; // Import karein



test('Login', async ({ page }) => {
test.setTimeout(120000);
  console.log("Starting Test...");

  await page.goto('https://qa-squadb-merath.web.azm-dev.com/');

  await smartClick(page, page.getByRole('button', { name: 'بدء تقديم طلب' }));
  await smartClick(page, page.getByText('الدخول عن طريق نفاذ'));
  await smartFill(page, page.getByRole('textbox', { name: 'اسم المستخدم \\ الهوية الوطنية' }),'Abdulrahman');
  await smartFill(page, page.getByRole('textbox', { name: 'كلمة المرور' }),'Abdulrahman');
  //await smartClick(page, "button[id='fake-start-service-id']"); //Fake ID for Self-Healing Test

  await smartClick(page, page.getByRole('button', { name: 'تسجيل الدخول' }));

  console.log("🎉 Login Test Passed!");


  await smartClick(page, page.getByRole('link', { name: 'الخدمات الإلكترونية', exact: true }));
  await smartClick(page, page.locator('div').filter({ hasText: /^تصفح تفاصيل الخدمة$/ }).nth(1));
  await smartClick(page, page.getByRole('button', { name: 'بدء الخدمة' }));

  await smartClick(page, page.locator('.service_card').filter({ hasText: 'إصدار وثيقة حصر ورثة جديدة' }).getByRole('button'));
  await smartClick(page, page.getByRole('button', { name: 'موافق', exact: true }));
  await page.waitForTimeout(2000);
  console.log("Enter Form Details");

  const dropdown = page.locator('#relationToInheritor');
  
  await expect(dropdown).toBeVisible({ timeout: 10000 }); 
  
  await dropdown.click({ force: true }); 

  const option = page.getByRole('option', { name: 'أصالة عن نفسه' });
    
  await option.click();

  const mobileField = page.getByRole('textbox', { name: 'رقم الجوال' });
  await mobileField.waitFor({ state: 'visible' });
  await mobileField.fill('0511122334');

  await page.getByRole('radio').nth(1).click();
  await page.getByRole('button', { name: 'حفظ ومتابعة' }).click();

  await expect(page.locator('body')).toContainText('اسم مقدم الطلب'); 
  await expect(page.locator('body')).toContainText('صالحه سعدون بن سعيد المطيري');

  await page.getByRole('button', { name: 'حفظ ومتابعة' }).click();

  await page.locator('#idType').click();
  await page.getByRole('option', { name: 'هوية وطنية' }).click();

  await page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill('1000589588');
  await page.getByRole('radio').nth(1).click();

  await page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill('1950/01/01');

  const fileInputs = page.locator('input[type="file"]');

  await fileInputs.first().setInputFiles('test-data/DumyFile1.pdf');
  await page.waitForTimeout(2000);
  await fileInputs.nth(1).setInputFiles('test-data/DumyFile2.pdf');
  await page.waitForTimeout(2000);

  await page.getByRole('button', { name: 'تحقق' }).click();
  await page.waitForTimeout(2000);

  await page.getByRole('button', { name: 'حفظ ومتابعة' }).click();
  
  await page.getByRole('button', { name: 'حفظ ومتابعة' }).click();

console.log("👉 Arabic Form filling started...");

  // --- STEP 1: Bulk Fill (Sab ko No/0 kar dein) ---
  const radioInputs = page.locator('input[type="radio"][value="0"]');
  await radioInputs.first().waitFor({ state: 'attached', timeout: 10000 });
  
  const radioCount = await radioInputs.count();
  for (let i = 0; i < radioCount; i++) {
    await radioInputs.nth(i).check({ force: true });
  }

  const numberInputs = page.locator('input[role="spinbutton"]');
  const numberCount = await numberInputs.count();
  for (let i = 0; i < numberCount; i++) {
    await numberInputs.nth(i).click({ force: true });
    await numberInputs.nth(i).fill('0');
  }
  console.log("✅ Default values (0/No) filled.");


 console.log("📝 Filling specific Arabic fields...");

  // 1. هل سبق للمتوفي الزواج من قبل؟ (Has the deceased ever been married?)
  // Select: نعم (Yes) -> name="42", value="1"
  const marriedBefore = page.locator('input[name="42"][value="1"]');
  await marriedBefore.check({ force: true });
  console.log("✅ Married Before: نعم");

  // // 2. عدد الزوجات على ذمة المتوفي (Number of wives)
  // // Fill: 1 -> id="10"
  // const wivesInput = page.locator('span[id="10"] input');
  // await wivesInput.click({ force: true }); // Click focus ke liye
  // await wivesInput.fill('1');
  // console.log("✅ Number of Wives: 1");

  // 3. عدد الأبناء الذكور على قيد الحياة (Number of living male children)
  // Fill: 1 -> id="11"
  const maleChildrenInput = page.locator('span[id="11"] input');
  await maleChildrenInput.click({ force: true });
  await maleChildrenInput.fill('1');
  console.log("✅ Living Male Children: 1");

  //   // 3. عدد الأبناء الذكور على قيد الحياة (Number of living female children)
  // // Fill: 1 -> id="11"
  // const FemaleChildrenInput = page.locator('span[id="12"] input');
  // await FemaleChildrenInput.click({ force: true });
  // await FemaleChildrenInput.fill('1');
  // console.log("✅ Living Female Children: 1");

  console.log("🎉 Form completely filled according to requirements!");
  await page.waitForTimeout(2000);

  await page.getByRole('button', { name: 'احسب عدد الورثة' }).click();

  await page.getByRole('button', { name: 'حفظ ومتابعة' }).click();

  await page.getByRole('button', { name: 'تخطي' }).click();

  // //Add Heir #1
  // await page.getByRole('button', { name: 'إضافة وارث آخر' }).click();
  // await page.waitForTimeout(1000);
  // await page.getByRole('button', { name: 'إضافة وارث اخر' }).click();

  // await page.locator('#heirIdType').click();
  // await page.getByRole('option', { name: 'هوية وطنية' }).click();

  // await page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill('1083295194');
  // await page.getByRole('radio').nth(1).click();

  // await page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill('1993/06/11');

  // await page.getByRole('button', { name: 'تحقق' }).click();

  // await page.getByRole('button', { name: 'إضافة', exact: true }).click();

  //  //Add Heir #2
  // await page.waitForTimeout(1000);
  // await page.getByRole('button', { name: 'إضافة وارث اخر' }).click();

  // await page.locator('#heirIdType').click();
  // await page.getByRole('option', { name: 'هوية وطنية' }).click();

  // await page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill('1082986272');
  // await page.getByRole('radio').nth(1).click();

  // await page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill('1993/09/24');

  // await page.getByRole('button', { name: 'تحقق' }).click();

  // await page.getByRole('button', { name: 'إضافة', exact: true }).click();

  //  //Add Heir #3
  // await page.waitForTimeout(1000);
  // await page.getByRole('button', { name: 'إضافة وارث اخر' }).click();

  // await page.locator('#heirIdType').click();
  // await page.getByRole('option', { name: 'هوية وطنية' }).click();

  // await page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill('1662972065');
  // await page.getByRole('radio').nth(1).click();

  // await page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill('2006/04/24');

  // await page.getByRole('button', { name: 'تحقق' }).click();

  // await page.getByRole('button', { name: 'إضافة', exact: true }).click();

  //  //Add Heir #4
  // await page.waitForTimeout(1000);
  // await page.getByRole('button', { name: 'إضافة وارث اخر' }).click();

  // await page.locator('#heirIdType').click();
  // await page.getByRole('option', { name: 'هوية وطنية' }).click();

  // await page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill('1280205893');
  // await page.getByRole('radio').nth(1).click();

  // await page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill('2006/06/07');

  // await page.getByRole('button', { name: 'تحقق' }).click();

  // await page.getByRole('button', { name: 'إضافة', exact: true }).click();

  //  //Add Heir #5
  // await page.waitForTimeout(1000);
  // await page.getByRole('button', { name: 'إضافة وارث اخر' }).click();

  // await page.locator('#heirIdType').click();
  // await page.getByRole('option', { name: 'هوية وطنية' }).click();

  // await page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill('1620028053');
  // await page.getByRole('radio').nth(1).click();

  // await page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill('2006/08/03');

  // await page.getByRole('button', { name: 'تحقق' }).click();

  // await page.getByRole('button', { name: 'إضافة', exact: true }).click();

  await page.getByRole('checkbox').click();

  await page.getByRole('button', { name: 'حفظ ومتابعة' }).click();

  //witness 1
  await page.locator('#relationToInheritor').click();
  await page.getByRole('option', { name: 'ابن العمة الشقيقة', exact: true }).click();

  await page.getByRole('textbox', { name: 'رقم الجوال' }).fill('0514466445')

  await page.locator('#idType').click();
  await page.getByRole('option', { name: 'هوية وطنية' }).click();
  await page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill('1000366466');

  await page.getByRole('radio').nth(1).click();
  await page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill('1972/07/27');

  await page.getByRole('button', { name: 'تحقق' }).click();
await page.waitForTimeout(1000);
  //Witness 2
    await page.locator('#relationToInheritor').click();
  await page.getByRole('option', { name: 'ابن العمة الشقيقة', exact: true }).click();

  await page.getByRole('textbox', { name: 'رقم الجوال' }).fill('0512233115')

  await page.locator('#idType').click();
  await page.getByRole('option', { name: 'هوية وطنية' }).click();
  await page.getByRole('spinbutton', { name: 'رقم الهوية' }).fill('1133557722');

  await page.getByRole('radio').nth(1).click();
  await page.getByRole('combobox', { name: 'تاريخ الميلاد' }).fill('1972/07/27');

  await page.getByRole('button', { name: 'تحقق' }).click();
await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'حفظ ومتابعة' }).click();


  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'حفظ ومتابعة' }).click();

  await page.waitForTimeout(10000);
});