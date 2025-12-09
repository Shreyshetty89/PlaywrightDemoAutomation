const{test,expect}=require('@playwright/test')
test("HandleAutoSuggestiontest", async function({page}){
await page.goto("https://www.google.com/")
await page.locator("//textArea[@aria-label='Search']").fill("Playwright")
await page.waitForSelector("//span[contains(.,'playwright documentation')]")
const element = await page.$$("//span[contains(.,'playwright documentation')]")
for(let i=0;i<=element.length;i++){
const text = await element[i].textContent()
if(text.includes('playwright documentation')){
    await element[i].click()
    break
}
}
//await page.keyboard.press("ArrowDown")
//await page.keyboard.press("ArrowDown")
//await page.keyboard.press("Enter")
})