const{test,expect}=require('@playwright/test')
test("FileUploadTest", async function({page}){

    await page.goto("https://practice.expandtesting.com/upload")
    await page.locator("//input[@id='fileInput']").setInputFiles("C:/Users/shrey/MyFirstProgram.js")
    await page.getByRole("button", {name: 'Upload'}).click()
    await page.waitForTimeout(5000)
    expect (await page.locator("//h1[contains(text(),'File Uploaded!')]")).toHaveText("File Uploaded!")
})