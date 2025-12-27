//const{test}=require("@playwright/test");
import {test} from "@playwright/test";

test("",async ({page})=>{
await page.goto("https://www.google.com");
await page.waitForTimeout(3000);
});

test("new test method",async ({page})=>{
// new test method body
// 

//go to google.com
await page.goto("https://www.google.com");

await page.waitForTimeout(3000);
});