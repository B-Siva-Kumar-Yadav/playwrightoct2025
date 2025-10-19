const {test, expect} = require('@playwright/test')

test('Login page ', async({page})=>{
    await page. goto('https://rahulshettyacademy.com/loginpagePractise/')
    await page.locator("//input[@id='username']").fill("rahulshettyacademy")
     await page.locator("//input[@id='password']").fill("learning")
     await page .locator("//input[@id='signInBtn']").click()
     //isVisible() - elememt is visible in the application or not 
     //waitFor() - which is use for the lovater/element to appear in the page 


    //  await page.locator('div.container> a.navbar-brand').waitFor()
     await expect(page.locator('div.container> a.navbar-brand')).toBeVisible()


})

test('Check box,radio button and drop down',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/angularpractice/')
    await page.locator("[name='name']").first().fill("boyini siva kumar yadav")
    await page.locator("[name='email']").fill("siva@gmail.com")
     // check() - whis is used to check or click thr radio button
    await page.locator("#exampleCheck1").check()
     // selectOption()- which is used to select the value from the static dropdown  
    await page.locator("#exampleFormControlSelect1").selectOption('Female')
    await page.waitForTimeout(5000)

})

test('upload file ', async({page})=>{
    await page.goto('https://qa-automation-practice.netlify.app/file-upload.html')
    await page.locator('#file_upload').setInputFiles("C:\\Users\\HP\\Pictures\\Ayyappa 333.jpg")
    await page.waitForTimeout(5000)
    await page.locator("[type='submit']").click()
    const result =await page.locator("#file_upload_response").isVisible()
    expect(result).toBeTruthy()


})


test('mouse hover', async({page})=>{
    
    await page.goto('https://www.spicejet.com/')
    await page.locator("//div[contains(text(),'Add-ons')]").hover()
    await expect(page .locator("//div[contains(text(),'Travel Assistance Services')]")).toBeVisible()
    

})