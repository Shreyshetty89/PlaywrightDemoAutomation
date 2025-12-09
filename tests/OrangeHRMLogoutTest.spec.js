const{test,expect}=require('@playwright/test')
const loginpage = require("../Pages/OrangeHRMLoginPage.spec")
const logout = require('../Pages/OrangeHRMHomePage.spec')
test('OrangeHRMLogout', async({page}) =>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page).toHaveTitle("OrangeHRM")
    const hrmlogin = new loginpage(page)
    await hrmlogin.logintoapp("Admin", "admin123")
    const hrmlogout = new logout(page)
    await hrmlogout.successfullogin()
    await hrmlogout.userlogout()
    await hrmlogout.verifylogout()
})