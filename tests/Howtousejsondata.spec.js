const{test,expect}=require('@playwright/test')
const json = JSON.parse(JSON.stringify(require("./testdata.json")))
test('Tousejsondata', async({page}) =>{

    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.locator("//input[@id='email1']").fill(testdata.username)

})