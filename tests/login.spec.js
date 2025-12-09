const{test,expect}=require('@playwright/test')
test("LoginTest", async function({page}){
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.getByPlaceholder("Username").fill("Admin", {delay:200})
await page.getByPlaceholder("Password").fill("admin123", {delay:100})
//await page.waitForTimeout(5000)
await expect (page).toHaveURL(/dashboard/)
await page.getByAltText("profile picture").first().click()
await page.getByText("Logout").click()
//await page.waitForTimeout(5000)
await expect (page).toHaveURL(/login/);
})