class OrangeHRMLoginPage
{
   constructor(page)
   {
    this.page =page
    this.username = "//input[@placeholder='Username']"
    this.password = "//input[@placeholder='Password']"
    this.login_btn = "//button[@type='submit']"
   }

   async logintoapp(user,pwd){

    await this.page.fill(this.username, user)
    await this.page.fill(this.password, pwd)
    await this.page.click(this.login_btn)

   }

}

module.exports=OrangeHRMLoginPage;