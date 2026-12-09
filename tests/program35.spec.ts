//Create a reusable Playwright login function

import {Page, expect} from '@playwright/test';

async function Login(page: Page, username:string, password:string, expectedurl?:string):Promise<void>{

    await page.locator('#user-name').fill(username);
    await page.locator('#password').fill(password);
    await page.locator('#login-button').click();

    if(expectedurl)
    {
        await expect(page).toHaveURL(expectedurl);
    }
}

// Example usage inside a Playwright test:
//
// await login(
//     page,
//     "standard_user",
//     "secret_sauce",
//     /inventory/
// );


