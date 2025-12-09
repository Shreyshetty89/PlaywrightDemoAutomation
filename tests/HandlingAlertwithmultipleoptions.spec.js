const{test,expect}=require('@playwright/test')
test("HandlingAlerts", async({page}) =>{
await page.goto("https://demo.automationtesting.in/Alerts.html")
await page.waitForTimeout(5000)
page.on("dialog", async dialog =>{
 
    expect (dialog.type()).toContain("confirm")
    expect (dialog.message()).toContain("Press a Button")
    await dialog.dismiss()
})
   await page.waitForTimeout(5000)
   await page.locator("//a[.='Alert with OK & Cancel ']").click()
   await page.locator("//button[normalize-space()='click the button to display a confirm box']").click()
})