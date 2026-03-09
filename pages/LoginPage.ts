import { Page } from '@playwright/test';
import { smartClick, smartFill } from '../utils/smartActions.js';

export class LoginPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToSite(url: string) {
        await this.page.goto(url);
    }

    async loginWithNafath(username: string, password: string) {
        await smartClick(this.page, this.page.getByRole('button', { name: 'بدء تقديم طلب' }));
        await smartClick(this.page, this.page.getByText('الدخول عن طريق نفاذ'));
        
        await smartFill(this.page, this.page.getByRole('textbox', { name: 'اسم المستخدم \\ الهوية الوطنية' }), username);
        await smartFill(this.page, this.page.getByRole('textbox', { name: 'كلمة المرور' }), password);
        await smartClick(this.page, this.page.getByRole('button', { name: 'تسجيل الدخول' }));
    }

    async navigateToHeirService() {
        await smartClick(this.page, this.page.getByRole('link', { name: 'الخدمات الإلكترونية', exact: true }));
        await smartClick(this.page, this.page.locator('div').filter({ hasText: /^تصفح تفاصيل الخدمة$/ }).nth(1));
        await smartClick(this.page, this.page.getByRole('button', { name: 'بدء الخدمة' }));
        await smartClick(this.page, this.page.locator('.service_card').filter({ hasText: 'إصدار وثيقة حصر ورثة جديدة' }).getByRole('button'));
        await smartClick(this.page, this.page.getByRole('button', { name: 'موافق', exact: true }));
        await this.page.waitForTimeout(2000);
    }
}