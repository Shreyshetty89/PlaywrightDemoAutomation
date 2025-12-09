const{test,expect}=require('@playwright/test')
test('Dummysignuptest', async({page}) =>{

    await page.goto("https://freelance-learn-automation.vercel.app/signup")
    //await page.waitForTimeout(5000)
    await page.waitForLoadState("networkidle")
    await page.locator("//input[@id='name']").fill("Rey Mysterio")
    await page.locator("//input[@id='email']").fill("rey@mysterio.com")
    await page.locator("//input[@id='password']").fill("1234567890")
    const javainterest = await page.locator("//label[contains(text(),'Java')]").click()
    const selinterest = await page.locator("//label[contains(text(),'Selenium')]").click()
    const interestcount = await page.locator("//input[@type='checkbox']").count()
    expect (interestcount).tobe(6)

})