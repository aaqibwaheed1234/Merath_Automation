import { Page, Locator } from '@playwright/test';
import { healSelector } from './aiHelper.js';

/**
 * Smart Click: Accepts a Locator object or a String selector.
 * If the click fails, it asks AI to find a new selector string and retries.
 */
export async function smartClick(page: Page, target: string | Locator) {
    try {
        // Step 1: Try normal click
        if (typeof target === 'string') {
            await page.click(target, { timeout: 10000 });
        } else {
            // Agar Locator hai (e.g. getByRole)
            await target.click({ timeout: 10000 });
        }

    } catch (error) {
        console.log(`⚠️ Click failed! AI healing starting...`);
        
        // Agar fail hua, to humein aik string representation chahiye AI ko bhejne ke liye
        // Agar locator tha, to hum uski description nikalne ki koshish karein gay, warna string use karein gay
        const selectorDescription = typeof target === 'string' ? target : "Complex Locator (getBy...)";

        // Page ka HTML lein
        const pageContent = await page.content();
        const errorMessage = (error as Error).message;

        // AI se poochna: "Ye selector fail hua, naya batao"
        const newSelector = await healSelector(pageContent, selectorDescription, errorMessage);

        if (newSelector) {
            console.log(`🔄 AI Found Fix: "${newSelector}"`);
            
            // AI hamesha String selector wapis karta hai (CSS/XPath)
            // Is liye hum page.click() use karein gay
            await page.click(newSelector);
            console.log("✅ Clicked using AI selector!");
        } else {
            throw error;
        }
    }
}

// Fill ke liye bhi same update:
export async function smartFill(page: Page, target: string | Locator, value: string) {
    try {
        if (typeof target === 'string') {
            await page.fill(target, value, { timeout: 10000 });
        } else {
            await target.fill(value, { timeout: 10000 });
        }
    } catch (error) {
        console.log(`⚠️ Fill failed! AI healing starting...`);
        const selectorDescription = typeof target === 'string' ? target : "Complex Locator";
        
        const pageContent = await page.content();
        const errorMessage = (error as Error).message;
        const newSelector = await healSelector(pageContent, selectorDescription, errorMessage);

        if (newSelector) {
            console.log(`🔄 AI Found Fix: "${newSelector}"`);
            await page.fill(newSelector, value);
        } else {
            throw error;
        }
    }
}