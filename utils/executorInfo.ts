import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '../');
const ALLURE_RESULTS_DIR = path.join(ROOT_DIR, 'allure-results');

export function generateExecutorInfo() {
    const executorInfo = {
        //name: process.env.EXECUTOR_NAME || process.env.USERNAME || process.env.USER || 'Local Machine',
        name: 'Meerath Automation User',
        type: process.env.CI ? 'ci' : 'local',
        buildName: process.env.BUILD_NAME || 'Mirath Automation',
        buildOrder: process.env.BUILD_NUMBER ? parseInt(process.env.BUILD_NUMBER) : Date.now(),
        buildUrl: process.env.BUILD_URL || '',
        reportName: `Mirath Portal Test Report - ${new Date().toLocaleDateString()}`,
    };

    fs.writeFileSync(
        path.join(ALLURE_RESULTS_DIR, 'executor.json'),
        JSON.stringify(executorInfo, null, 2)
    );
    console.log('✅ Executor Info Added to Allure Report');
}