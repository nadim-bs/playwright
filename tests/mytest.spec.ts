import {test, expect} from '@playwright/test';

// fixture - global variable : page, browser, context
test("Verify page title",async ({page})=>{
    await page.goto("https://oneid.com.bd/login");
    let pageTitle:string = await page.title();
    expect(await page.title()).toBe("OneID Wallet User Portal");

})