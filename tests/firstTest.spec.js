const {test} = require('@playwright/test')

test("First Test" , ({browser})=>{

    // creating an instance of a browser - it will open a browser 
    // creating a page inside the browser instance - where we can do our actions in terms of automation 

    const context = browser.newContext() //fresh browser insatnce 
    const page = context.newPage() // this will create a fresh page inside the browser 
    
})  