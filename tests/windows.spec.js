const {test, expect} = require('@playwright/test')

test.only('child window handling ', async({browser})=>{

    const context = await browser.newContext()
    const page =  await context.newPage()

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    const page1 = context.waitForEvent('page')
    await page.locator("[href*='documents-request']").click()
    const newPage = await page1
    await newPage.getByRole('heading',{name:'Documents request'}).waitFor()
    const result = await newPage.getByRole('heading',{name:'Documents request'}).isVisible()
    expect(result).toBeTruthy()
    await page.locator("[name='username']").fill("testing")
    await page.waitForTimeout(5000)



})