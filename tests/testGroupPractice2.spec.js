const { test } = require("@playwright/test");

test.describe("Group Practice 2 - empty group", () => {
  test.beforeEach(async ({ page }) => {
    // TODO: değiştir: gerçek başlangıç URL'sini veya setup adımlarını ekleyin
    await page.goto("https://practice.cydeo.com");
  });
  //after each
  test.afterEach(async ({ page }) => {
    await page.waitForTimeout(2000);
  });

  // Intentionally left empty — add tests here.
  test("check: checks if it hasnt been checked yet", async ({ page }) => {
    // Navigate to Checkboxes page and click the link
    await page.getByText("Checkboxes").click();

    // Küçük bekleme: sayfa yüklenmesini beklemek için gerekirse arttırın
    await page.waitForTimeout(500);

    // Birinci checkbox için güvenli locator (XPath olarak)
    const firstCheckbox = page.locator('xpath=(//input[@type="checkbox"])[1]');
    await firstCheckbox.check();

    await page.waitForTimeout(2000);
  });

  test("uncheck", async ({ page }) => {
    // TODO: implement test steps
    // Navigate to Checkboxes page and click the link
    await page.getByText("Checkboxes").click();

    // Küçük bekleme: sayfa yüklenmesini beklemek için gerekirse arttırın
    await page.waitForTimeout(500);

    // Birinci checkbox için güvenli locator (XPath olarak)
    const firstCheckbox = page.locator('xpath=(//input[@type="checkbox"])[1]');
    await firstCheckbox.check();
    await page.waitForTimeout(2000);
    await firstCheckbox.uncheck();
    await page.waitForTimeout(2000);
  });
  test("selectOption", async ({ page }) => {
    // TODO: implement test steps
    await page.getByText("Dropdown").click();
    await page.waitForTimeout(500);
    let simpleDropdown = page.locator("//select[@id='dropdown']");
    simpleDropdown.selectOption("1");
    await page.waitForTimeout(2000);
    //select by visible text
    simpleDropdown.selectOption({ label: "Option 2" });
    await page.waitForTimeout(2000);
  });
});
