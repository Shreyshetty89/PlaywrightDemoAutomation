const {test,expect}= require('@playwright/test')
test("MyFirstTest", async function({page}) {
    
    expect(10).toBe(10)
})

test.skip("MySecondTest", async function({page}){

    expect(100).toBe(101)
})

test.only("MyThirdTest", async function({page}){

    expect("Shrey Shetty").toContain("Shrey")
    expect("true").toBe("true")
})

test("MyFourthTest", async function({page}){
expect("Shrey Shetty".includes("Shre")).toBeFalsy
})