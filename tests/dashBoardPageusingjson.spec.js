const { test, expect } = require("@playwright/test");
const {LoginPage} = require("../pageObject/LoginPage")
const {DashBoardPage} = require("../pageObject/dashBoardPage")

const data = JSON.parse(JSON.stringify(require("../utils/loginpage.json")))





let loginpage;
let dashpage;

test.beforeEach(async ({ page }) => {
loginpage = new LoginPage(page)
dashpage = new DashBoardPage(page)
  await loginpage.launchurl(data.url);
  await loginpage.validlogin( data.username,data.password)
  await page.waitForTimeout(5000);
})


test ('add a product to a cart ' , async ()=>{
    await  dashpage.searchaddcart(data. productname)
   
})
