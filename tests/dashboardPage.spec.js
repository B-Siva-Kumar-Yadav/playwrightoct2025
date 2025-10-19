const { test, expect } = require("@playwright/test");
const {LoginPage} = require("../pageObject/LoginPage")
const {DashBoardPage} = require("../pageObject/dashBoardPage")



const username = 'kumarsivab22@gmail.com';
const password = 'Siva12345';


const productname = 'iphone 13 pro'


let loginpage;
let dashpage;

test.beforeEach(async ({ page }) => {
loginpage = new LoginPage(page)
dashpage = new DashBoardPage(page)
  await loginpage.launchurl();
  await loginpage.validlogin( username,password)
  await page.waitForTimeout(5000);
})


test ('add a product to a cart ' , async ()=>{
    await  dashpage.searchaddcart( productname)
   
})
