import {test} from "@playwright/test";

test.describe('@envTest environment variables', () => {
   test('test with env variables', async ({ page }) => {
    console.log(process.env.PRACTICE_PASSWORD);
    console.log(process.env.PRACTICE_USERNAME);

    let encodedCreds = Buffer.from(`${process.env.PRACTICE_USERNAME}:${process.env.PRACTICE_PASSWORD}`).toString("base64");
    await page.setExtraHTTPHeaders({ Authorization: `Basic ${encodedCreds}` });
    await page.goto("https://practice.cydeo.com/basic_auth");
    await page.waitForTimeout(3000);
   });
   
    
});
