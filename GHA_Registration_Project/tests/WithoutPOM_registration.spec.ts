import {test, expect} from '@playwright/test';
test.describe('Without POM GHA Registration', ()=>{

    test('Fill Registration form without POM', async ({page})=>{
        await page.goto('https://www.ghadiscovery.com/');
        await page.getByRole('button',{name:'SIGN UP'}).click();
        await page.getByPlaceholder('Your first name').fill('Ravi');
        await page.getByPlaceholder('Your last name').fill('Malik');
        await page.getByPlaceholder('Your email address').fill('ravtest91@gmail.com');
        await page.getByPlaceholder('Your city').fill('Dubai');
        // Custom (non-<select>) dropdown: open it, then click the option by its accessible role
        const country = page.getByPlaceholder('Select your country');
        await country.click();
        await page.getByRole('option', {name: 'United Arab Emirates', exact: true}).click();
        await expect(country).toHaveValue('United Arab Emirates');
        const state = page.getByPlaceholder('Select your state');
        await state.click();
        await page.getByRole('option',{name:'Abu Dhabi', exact:true}).click();
        await expect(state).toHaveValue('Abu Dhabi');


        await page.getByRole('button',{name:'next'}).click();

        await page.waitForTimeout(15000);
    })
})