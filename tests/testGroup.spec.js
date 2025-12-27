import { test, expect } from "@playwright/test";
test.describe("", () => {
  test.beforeEach(async ({}) => {
    console.log("before Each");
  });
  test.afterEach(async ({}) => {
    console.log("after Each");
  });
  test.beforeAll(async ({}) => {
    console.log("before All");
  });
  test.afterAll(async ({}) => {
    console.log("after All");
  });

  test("TestCase1", async ({ page }) => {
   console.log("testcase 1");
  });

  test("TestCase2", async ({ page }) => {
    console.log("Testgcase 2");
  });
});