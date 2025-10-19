const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pageObject/LoginPage");

const data = JSON.parse(JSON.stringify(require("../utils/loginpage.json")))



let loginpage;

test.beforeEach(async ({ page }) => {
loginpage = new LoginPage(page)
  await loginpage.launchurl(data.url);
  await page.waitForTimeout(5000);
});

test('check the login with valid credentials', async () => {
  await loginpage.validlogin(data.username, data.password);
  await expect(loginpage.homepageidentifier).toBeVisible();
});

test('check the login with invalid credentials', async () => {
  await loginpage.invalidlogin(data.username, data.invaliduserpassword);
  await expect(loginpage.errormessage).toHaveText('Incorrect email or password.');
});