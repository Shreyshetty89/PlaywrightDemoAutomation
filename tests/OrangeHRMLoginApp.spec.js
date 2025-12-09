const{test,expect}=require('@playwright/test')
const loginpage = require("../Pages/OrangeHRMLoginPage.spec")
test("OrangeHRMLoginTest", async({page}) =>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page).toHaveTitle("OrangeHRM")
    const hrmlogin = new loginpage(page)
    await hrmlogin.logintoapp("Admin", "admin123")
    

});