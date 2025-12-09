const{test,expect}=require('@playwright/test')
test("HandlingIFrames", async({page}) =>{

    await page.goto("https://demo.automationtesting.in/Frames.html")
    const iframe = await page.frameLocator("//iframe[@name='SingleFrame']")
    await page.locator("//input[@type='text']").fill("Test1")
    await page.pause()

})