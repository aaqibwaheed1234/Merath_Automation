import { Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToSite(url: string) {
        await this.page.goto(url, { waitUntil: 'networkidle' });
    }

    async loginWithNafath(username: string, password: string) {
        await this.page.getByRole('button', { name: 'بدء تقديم طلب' }).click();
        await this.page.getByText('الدخول عن طريق نفاذ').click();
        
        await this.page.getByRole('textbox', { name: 'اسم المستخدم \\ الهوية الوطنية' }).fill(username);
        await this.page.getByRole('textbox', { name: 'كلمة المرور' }).fill(password);
        await this.page.getByRole('button', { name: 'تسجيل الدخول' }).click();
    }

    async navigateToHeirService() {
        await this.page.getByRole('link', { name: 'الخدمات الإلكترونية', exact: true }).click();
        await this.page.locator('div').filter({ hasText: /^تصفح تفاصيل الخدمة$/ }).nth(1).click();
        await this.page.getByRole('button', { name: 'بدء الخدمة' }).click();
        await this.page.locator('.service_card').filter({ hasText: 'إصدار وثيقة حصر ورثة جديدة' }).getByRole('button').click();
        await this.page.waitForTimeout(2000);
        await this.page.getByRole('button', { name: 'موافق', exact: true }).click();
        await this.page.waitForTimeout(2000);
    }
}