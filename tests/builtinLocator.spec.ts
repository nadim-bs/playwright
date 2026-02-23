import {test, expect, Locator} from '@playwright/test';

test("Verify playwright builtin locators", async ({page})=>{
    await page.goto("https://demo.nopcommerce.com/");

    //1) page. getbyAltText(): use this locator when element supports alt text such as img and area elements
    const logo:Locator = page.getByAltText("nopCommerce demo store");
    await expect(logo).toBeVisible();

    // 2) page.getByText(): Find an element by the text it contains. You can match by a substring, exact string, regex. 
    //Locate by visible text.
    //  Use this locator to find non-interactive elements like div, span, p, etc.For interactive elements like button, a, input, etc. use role locator.
    await expect(page.getByText("Welcome to our store")).toBeVisible();
    // await expect(page.getByText("Welcome to our store", {exact: true})).toBeVisible();

    // 3) page.getByRole():Locating by role. (role is not an attribute)
    //  Role locators include buttons, checkboxes, headings, links, lists, tables, and many more
    await page.getByRole("link",{ name: "Register" }).click();
    await expect(page.getByRole("heading", { name: "Register" })).toBeVisible(); // we can also use getByText() to locate heading 

    // 4) page.getByLabel(): use this locator to find form elements like input, select, textarea, etc. 
    await page.getByLabel("First name").fill("John");
    await page.getByLabel("Last name").fill("Doe");
    await page.getByLabel("Email").fill("john.doe@example.com");

    // 5) page.getByPlaceholder(): use this locator to find input elements by their placeholder text.
    await page.getByPlaceholder("Search store").fill("nike");

    // 6) page.getByTitle(): use this locator to locate elements by their title attribute.



})
