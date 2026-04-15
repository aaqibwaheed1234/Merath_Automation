import { test as base } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateExecutorInfo } from './executorInfo.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '../');
const ALLURE_RESULTS_DIR = path.join(ROOT_DIR, 'allure-results');
const SCREENSHOTS_DIR = path.join(ALLURE_RESULTS_DIR, 'attachments');
const HISTORY_DIR = path.join(ALLURE_RESULTS_DIR, 'history');
const ALLURE_REPORT_HISTORY = path.join(ROOT_DIR, 'allure-report', 'history');
const traceDir = path.join(ALLURE_RESULTS_DIR, 'traces');

// ─────────────────────────────────────────
// ENSURE DIRECTORIES EXIST
// ─────────────────────────────────────────
[ALLURE_RESULTS_DIR, SCREENSHOTS_DIR, HISTORY_DIR].forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// ─────────────────────────────────────────
// ENVIRONMENT PROPERTIES
// ─────────────────────────────────────────
fs.writeFileSync(
    path.join(ALLURE_RESULTS_DIR, 'environment.properties'),
    `Browser=Chrome\nBaseURL=https://ops-merath.web.azm-dev.com\nEnvironment=DEV\nOS=Windows 11`
);

// ─────────────────────────────────────────
// PRESERVE HISTORY
// ─────────────────────────────────────────
if (fs.existsSync(HISTORY_DIR) && fs.readdirSync(HISTORY_DIR).length > 0) {
    console.log('🔁 History already present.');
} else if (fs.existsSync(ALLURE_REPORT_HISTORY)) {
    console.log('📦 Copying local history from previous allure-report...');
    fs.cpSync(ALLURE_REPORT_HISTORY, HISTORY_DIR, { recursive: true });
} else {
    console.log('⚠️ No history found. This may be the first run.');
}

// ─────────────────────────────────────────
// EXECUTOR INFO
// ─────────────────────────────────────────
generateExecutorInfo();

// ─────────────────────────────────────────
// EXPORT CUSTOM TEST WITH HOOKS
// ─────────────────────────────────────────
export const test = base.extend({
    page: async ({ page, context }, use, testInfo) => {

        // START TRACING
        await context.tracing.start({ screenshots: true, snapshots: true });
        console.log('🚀 Tracing started.');

        await use(page);

        // SAVE TRACE
        if (!fs.existsSync(traceDir)) fs.mkdirSync(traceDir, { recursive: true });
        const tracePath = path.join(traceDir, `${Date.now()}-trace.zip`);
        await context.tracing.stop({ path: tracePath });
        if (fs.existsSync(tracePath)) {
            await testInfo.attach('trace', { path: tracePath, contentType: 'application/zip' });
        }

        // SCREENSHOT ON FAILURE
        if (testInfo.status !== testInfo.expectedStatus) {
            console.log('⚠️ Test failed, capturing screenshot...');
            const screenshot = await page.screenshot({ fullPage: true });
            await testInfo.attach('screenshot', {
                body: screenshot,
                contentType: 'image/png'
            });
            console.log('📸 Screenshot attached to Allure report.');
        } else {
            console.log('✅ Test passed, no screenshot needed.');
        }
    }
});