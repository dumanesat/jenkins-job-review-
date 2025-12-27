import { test, expect } from "@playwright/test";

test("verify title", async ({ page }) => {
  // Test kodlarını buraya yazacaksın

  
  await page.goto("https://practice.cydeo.com");
let actualTitle=await page.title();
// pause for three seconds
console.log(actualTitle);
  // Örnek: Başlığı kontrol et
  await expect(page).toHaveTitle(/Practice/);
});


test("verify url", async ({ page }) => {
  // Test kodlarını buraya yazacaksın

  // Örnek: Google'a git
  await page.goto("https://practice.cydeo.com");

  // Örnek: Başlığı kontrol et
  let url = page.url();
  console.log(url);
});

test("set window size", async ({ page }) => {
  // Test kodlarını buraya yazacaksın

  // Örnek: Google'a git
  await page.goto("https://practice.cydeo.com");

  // Örnek: Başlığı kontrol et
  //await page.setViewportSize({width:1850,height:1080});
  await page.waitForTimeout(3000);
});


