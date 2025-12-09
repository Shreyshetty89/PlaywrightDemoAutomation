const{test,expect}=require('@playwright/test')
test("Keyboardeventstest", async function({page}){
await page.goto("https://www.google.com/")
await page.locator("//textArea[@aria-label='Search']").fill("Mitochondria")
await page.keyboard.press("ArrowLeft")
await page.keyboard.down("Shift")
for(let i=0;i<=5; i++){
await page.keyboard.press("ArrowLeft")
}
await page.keyboard.up("Shift")
await page.keyboard.press("Backspace")
})