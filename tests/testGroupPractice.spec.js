//description
import { test, expect } from "@playwright/test";
test.describe("practice.cydeo", () => {
//before each
  test.beforeEach(async ({page}) => {
    await page.goto("https://practice.cydeo.com");

    
  });

  //after each
    test.afterEach(async ({page}) => {
        await page.waitForTimeout(2000);
    });
    
  test("Title", async ({ page }) => {
    console.log(await page.title());
    
  });

  test("url", async ({ page }) => {
    console.log(page.url());});
});
