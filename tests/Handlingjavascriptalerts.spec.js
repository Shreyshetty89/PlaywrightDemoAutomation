const{test,expect}=require('@playwright/test')
test("HandlingAlerts", async ({page}) =>{

    await page.goto("https://demo.automationtesting.in/Alerts.html")
    await page.waitForTimeout(5000)
    page.on('dialog', async (t) => 
    {
        expect(t.type()).toContain("alert") 
        expect(t.message()).toContain("I am an alert box!")
        await t.accept()
    }) // works as a listener
    await page.getByRole("button", {name: "click the button to display an alert box:"}).click()
})