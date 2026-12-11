import {test, expect} from '@playwright/test';
test.describe('Without POM', () => {
test('Fill form without Pom', async ({page}) =>{
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByRole('textbox', {name:'password'}).fill('tta_secret');
    await page.getByRole('button', {name:'Login'}).click();
    
})
})