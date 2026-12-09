import {test, expect} from '@playwright/test';
import * as xlsx from 'xlsx';
import * as path from 'path';

// Column names must match the header row in testdata/users1.xlsx exactly
type User1 = {
    firstName: string;
    email: string;
};

//function to read excel file
function readExcelFile():User1[]{
    const filePath1= path.join(__dirname,'../testdata/users1.xlsx');
    const workbook1= xlsx.readFile(filePath1);
    const sheet1=workbook1.Sheets[workbook1.SheetNames[0]];
  
    return xlsx.utils.sheet_to_json<User1>(sheet1);
};

const users1=readExcelFile();

//Run one test per row in excel
for(const user of users1){
    test(`Fill form with data from excel → ${user.firstName} (${user.email})`, async ({page}) => {
    // This form has firstname + email fields (note: test id is "firstname", no hyphen)
    await page.goto('https://app.thetestingacademy.com/playwright/widgets/keyboard-form.html');
    await page.getByTestId('firstname').fill(user.firstName);
    await page.getByTestId('email').fill(user.email);
    await expect(page.getByTestId('firstname')).toHaveValue(user.firstName);
    await expect(page.getByTestId('email')).toHaveValue(user.email);
})
};


