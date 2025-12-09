const{test,expect}=require('@playwright/test')
test("dropdowntest" ,async function({page}){

    /*
    Order of Preference for selectoption
    label, value, index
    */

await page.goto("https://freelance-learn-automation.vercel.app/signup")
await page.getByPlaceholder("Name").fill("rey")
await page.getByPlaceholder("Email").fill("rey@mysterio.com")
await page.getByPlaceholder("Password").fill("Rey@1234567890")
await page.locator("#state").selectOption({index:4})
await page.waitForTimeout(3000)
await page.locator("#state").selectOption({label:"Karnataka"})
await page.waitForTimeout(2000)
await page.locator("#state").selectOption({value:"Himachal Pradesh"})
await page.waitForTimeout(5000)
//const value = await page.locator("#state").textContent()
//console.log("All values of dropdown are "+value)
//await expect(value.includes("Kerala")).toBeTruthy()
let state = await page.$("#state")
let allstates = await state.$$("option")
let ddstatus = false
for(let i=0; i<allstates.length;i++){
    let states = allstates[i]
    let value = await states.textContent()
    if(value.includes("Karnataka")){
        ddstatus = true
        break
    }
    console.log("Values of states are "+value);
    await expect(ddstatus).toBeTruthy
}
})