const{test,expect}=require('@playwright/test')

class OrangeHRMHomePage{
    constructor(page){
        this.page =page
        this.dashboard = "//h6[.='Dashboard']"
        this.userdropdown = "//i[@class='oxd-icon bi-caret-down-fill oxd-userdropdown-icon']"
        this.logout = "//a[contains(.,'Logout')]"
        this.logoutverify = "//h5[contains(.,'Login')]"
    }

    async successfullogin(){
     await expect(this.page.locator(this.dashboard)).toBeVisible()
    }

    async userlogout(){
     this.page.click(this.userdropdown)
     this.page.click(this.logout)
     
    }

    async verifylogout(){
        await expect(this.page.locator(this.logoutverify)).toBeVisible()
    }
}
  module.exports= OrangeHRMHomePage