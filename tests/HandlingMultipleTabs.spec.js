const{test,expect}=require('@playwright/test')
test("Handlingmultipletabs", async({browser}) =>{

    const context = await browser.newContext()
    const page = await context.newPage();
    await page.goto("https://vinothqaacademy.com/multiple-windows/")
    const [newPage] = await Promise.all 
    (
     [
        context.waitForEvent("page"),
        page.locator("//div[@class='elementor-element elementor-element-f5f0e8d elementor-widget elementor-widget-html']//button[@id='button1']").click()
     ]
    )
    await newPage.locator("//input[@id='nameInput']").fill("Rey Mysterio")
    await newPage.close()
    await page.locator("//button[contains(.,'New Browser Window')]").click()

});