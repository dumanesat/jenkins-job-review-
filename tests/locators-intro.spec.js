
import { test } from "@playwright/test";

test("new test method",async ({page})=>{
// new test method body
// 

//go to google.com
await page.goto("https://www.google.com");
await page.getByRole('button', { name: 'Accept all' }).click();
let searchBox = page.locator("//textarea[@class='gLFyf']");
await searchBox.type("cydeo");
await searchBox.press("Enter");

await page.waitForTimeout(2000);
});

test.describe('', () => {
    test('', async ({ page }) => {
        
    })
    
})
