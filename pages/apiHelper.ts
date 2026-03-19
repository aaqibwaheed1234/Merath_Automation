import { APIRequestContext, expect, Page } from '@playwright/test';

export class ApiHelper {
    readonly request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    async approveRequestViaAPI(requestNumber: string, identityId: number, actionId: number) {
        console.log(`📡 Sending API call for Supervisor Approval (Request #: ${requestNumber})...`);

        const response = await this.request.post('https://ops-merath.api.azm-dev.com/api/v1/inheritance/inheritance-webhook/', {
            data: { request_number: requestNumber, identity_id: identityId, action_id: actionId },
        });

        const bodyText = await response.text();
        console.log('✅ Approval API response:', response.status(), bodyText);

        expect(response.ok(), `API failed: ${response.status()} ${bodyText}`).toBeTruthy();
    }
}


export class ApprovalPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async approveAsWitness() {
        await this.page.getByRole('link', { name: 'طلبات المصادقة' }).click();
        await this.page.getByRole('button', { name: 'تفاصيل الطلب' }).click();
        await this.page.getByRole('button', { name: 'قبول المصادقة' }).click();
        await this.page.getByRole('button', { name: 'موافق', exact: true }).click();

        // Wait for success popup
        await this.page.waitForTimeout(5000); // Just to observe the final state
    }

}