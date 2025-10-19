const {test, expect } = require("@playwright/test")

const productname = 'iphone 13 pro'

test('place order and validate it ', async({page})=>{
    await page.goto('https://rahulshettyacademy.com/client')
    await page.getByPlaceholder('email@example.com').fill('kumarsivab22@gmail.com')
    await page.getByPlaceholder('enter your passsword').fill('Siva12345')
    await page.locator('#login').click()
    await expect(page.getByRole('button',{name:' HOME '})).toBeVisible()
    const products = await page.locator('div.card-body')
      //allTextContents() - this is the method which is returning the text value from multiple elememts
      const productTexts = await products.locator('b').allTextContents()
      console.log(productTexts);
     const count =await  products.count()
 
     for(let i=0 ; i<count; i++){
       const producttext = await products.nth(i).locator('b').textContent()
       if(producttext === productname){
        await products.nth(i).getByRole('button',{name:' Add To Cart'}).click()
        break;
       }
     }

     await page.locator(' #toast-container').waitFor()
    await expect(page.locator(' #toast-container')).toBeVisible()
    await page.locator("[routerlink='/dashboard/cart']").click()
    await expect(page.locator("//h1[contains(text(),'My Cart')]")).toBeVisible()
    await page.getByRole('button',{name:'Checkout'}).click()
    await page.getByPlaceholder('Select Country').pressSequentially('ind')
    const dropdownvalues = await page.locator('.ta-results button')
    await dropdownvalues.first().waitFor()
  const countdropdownvalues= await dropdownvalues.count()

  for(let i=0;i<countdropdownvalues;i++){
   const dropdowntext= await  dropdownvalues.nth(i).textContent()
   if(dropdowntext === " India"){
       await  dropdownvalues.nth(i).click()
        break;
   }
  }
   
  await page.getByText("Place Order ").click()
  await expect(page.locator(".hero-primary")).toBeVisible()
  const orderidlocater = await page.locator('.em-spacer-1 .ng-star-inserted').first()
  const orderID = await orderidlocater.textContent()
  await console.log(orderID)
  await page.locator("//button[@routerlink='/dashboard/myorders']").click()
  const rows = await page.locator('tbody tr ')
  const rowscount = rows.count()
  for(let i=0; i<rowscount; i++){
    const orderidtext = rows.nth(i).locator("th").textContent()
    if(orderID.includes(orderidtext)){
        await rows.nth(i).getByText('View').click()
        break;
    }
  }
  await page.locator('p.tagline').waitFor()
 const ordersummeryid=  await page.locator('div.col-text ').textContent()
 await expect( orderID.includes(ordersummeryid)).toBeTruthy()

 await page.waitForTimeout(5000)

    
})