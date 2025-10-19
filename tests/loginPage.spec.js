// const { test,expect } = require("@playwright/test")
// const {LoginPage}=require("../pageObject/LoginPage")

// const username = 'kumarsivab22@gmail.com';
// const password = 'Siva12345';
// const invaliduserpassword = 'kumar123';

// let loginpage;

// test.beforeEach(async({page})=>{
//  loginpage = new LoginPage(page)
//   await loginpage.launchurl()
//   await page.waitForTimeout(5000);
// })

// test('check the login with valid credentials', async()=>{
//    await loginpage.validlogin(username,password)
//    await expect(loginpage.homepageidentifier).toBeVisible()
// })

// test('check the login with invalid credentials', async()=>{
//     await loginpage.invalidlogin( username,invaliduserpassword)
//     await expect(loginpage.errormessage).toHaveText('Incorrect email or password.');
// })

const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pageObject/LoginPage");

const username = 'kumarsivab22@gmail.com';
const password = 'Siva12345';
const invaliduserpassword = 'kumar123';

let loginpage;

test.beforeEach(async ({ page }) => {
loginpage = new LoginPage(page)
  await loginpage.launchurl();
  await page.waitForTimeout(5000);
});

test('check the login with valid credentials', async () => {
  await loginpage.validlogin(username, password);
  await expect(loginpage.homepageidentifier).toBeVisible();
});

test('check the login with invalid credentials', async () => {
  await loginpage.invalidlogin(username, invaliduserpassword);
  await expect(loginpage.errormessage).toHaveText('Incorrect email or password.');
});
