const{test,expect}=require('@playwright/test')
test("MouseHoverTest", async function({page}){
await page.goto("https://freelance-learn-automation.vercel.app/signup")
await page.getByPlaceholder("Name").fill("Andrey")
await page.getByPlaceholder("Email").fill("andrey@google.com")
await page.getByPlaceholder("Password").fill("andrey123456")
await page.getByLabel("Java").check()
await page.getByLabel("Selenium").check()
await page.locator("#state").selectOption({label:"Karnataka"})
await page.locator("//option[@value='Swimming']").click()
await page.getByRole("button", {name:"Sign up"}).click()
await page.waitForTimeout(5000)
/*
await page.hover('#menu')
or
const menu = page.locator('#menu)
await menu.hover()
*/
})