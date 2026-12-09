import {test, expect} from '@playwright/test';
import {faker} from '@faker-js/faker';
test.describe('Data-driven testing with Faker', () =>
    {
    test('Fill form with random data', async ({page}) => 
    {
        // 1. Go to the form page
        await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
        // 2. Generate random data using Faker
        const userdata=
        {
            username: faker.internet.username(),
            password: faker.internet.password(),
        };
        // 3. Fill the form with random data
       await page.getByRole('textbox', { name: 'Username' }).fill(userdata.username);
       await page.getByRole('textbox',{name:'Password'}).fill(userdata.password);

        // 4. Assert values were entered correctly (before clicking Login)
       await expect(page.getByRole('textbox', {name:'Username'})).toHaveValue(userdata.username);
       await expect(page.getByRole('textbox', {name:'Password'})).toHaveValue(userdata.password);

        // 5. Random credentials are not real users, so login must be rejected
       await page.getByRole('button', {name:'Login'}).click();
       await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
    })
   
});