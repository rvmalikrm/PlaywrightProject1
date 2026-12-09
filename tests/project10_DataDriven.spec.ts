import {test, expect} from '@playwright/test';
import * as xlsx from 'xlsx';
import * as path from 'path';

// Column names must match the header row in testdata/users.xlsx exactly
type User = {
    firstName: string;
    lastName: string;
    telephone: number;
    password: string;
    subscribeNewsletter: 'Yes' | 'No';
};

// ── Read Excel file
function getTestData(): User[] {
    const filePath = path.join(__dirname, '../testdata/users.xlsx');
    const workbook = xlsx.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    return xlsx.utils.sheet_to_json<User>(sheet);
}
const users = getTestData();

// ── Run one test per row in Excel ────────────────────
for (const user of users) {
    test(`Fill form → ${user.firstName} ${user.lastName}`, async ({page}) => {

        // 1. Go to the form page
        await page.goto('https://app.thetestingacademy.com/playwright/tables/practice#page');

        // 2. Fill First Name
        const firstName = page.getByTestId('first-name');
        await firstName.fill(user.firstName);

        // 3. Fill Last Name
        const lastName = page.getByTestId('last-name');
        await lastName.fill(user.lastName);

        // 4. Assert values were entered correctly
        await expect(firstName).toHaveValue(user.firstName);
        await expect(lastName).toHaveValue(user.lastName);
        console.log(`✅ Filled: ${user.firstName} ${user.lastName}`);
    });
}
