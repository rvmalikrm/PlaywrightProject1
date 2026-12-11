import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import * as manoj from 'dotenv';
import * as ravi from 'path';

// __dirname is POM_Design/tests, so the .env file is one folder up
manoj.config({path: ravi.resolve(__dirname, '../.env')});

// Not USERNAME: Windows already defines USERNAME (your Windows login), and dotenv won't override it
const USERNAME = process.env.TTA_USERNAME!;
const PASSWORD = process.env.TTA_PASSWORD!;


test.describe('With POM', () => {
    test('Fill form with Pom', async ({page}) =>{
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL('https://app.thetestingacademy.com/playwright/ttacart/inventory');
    })
}
)
