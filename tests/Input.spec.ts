import { test, expect, chromium } from '@Playwright/test';

// const browser  =  await chromium.launch();
// const context = await browser.newContext();
// const page  = await context.newPage();

test("verify Input field- Using Only test function", async ({ page }) => {
    await page.goto("https://letcode.in/");
    await page.getByRole('link', { name: "Explore Workspace" }).click();
    await expect.soft(page.getByRole('heading', { name: "Ready to be a Pro Engineer?" })).toBeVisible();
    await page.getByRole('link', { name: " Edit " }).click();
    expect.soft(page).toHaveURL("https://letcode.in/edit");
    await expect.soft(page.getByRole('heading', { name: "Input" })).toBeVisible();
    await page.getByPlaceholder("Enter first & last name").clear();
    await page.fill("#fullName", "Naga Chakka");

    const inputLocator = page.locator("#join");
    await inputLocator.fill("I am good ");
    await expect.soft(inputLocator).toHaveValue("I am good ")
    await inputLocator.pressSequentially("boy");
    await expect(inputLocator).toHaveValue('I am good boy');
    console.log(await inputLocator.inputValue());
    let content = await page.getAttribute("#getMe", "value");
    console.log(content)
    expect(content).toBe("ortonikc");
    await page.fill("#clearMe", "");
    await expect(page.locator("#clearMe")).toBeEmpty();
    await expect(page.locator("#noEdit")).toBeDisabled();
    let notEditableField = page.locator("#dontwrite");
    expect(notEditableField).not.toBeEditable();
});
test.describe("Verify checks for input fields- using test.describe", async () => {
    
    test.beforeEach(async ({ page }) => {

        await page.goto("https://letcode.in/");
        await page.getByRole('link', { name: "Explore Workspace" }).click();

        await page.getByRole('link', { name: " Edit " }).click();
        await expect(page).toHaveURL("https://letcode.in/edit");

    })


    test("Enter your full Name", async ({ page }) => {
        expect.soft(page).toHaveURL("https://letcode.in/edit");
        await expect.soft(page.getByRole('heading', { name: "Input" })).toBeVisible();
        await page.getByPlaceholder("Enter first & last name").clear();
        await page.fill("#fullName", "Naga Chakka");
    })

    test("Append a text and press keyboard tab", async ({ page }) => {

        const inputLocator = page.locator("#join");
        await inputLocator.fill("I am good ");
        await expect.soft(inputLocator).toHaveValue("I am good ")
        await inputLocator.pressSequentially("boy");
        await expect(inputLocator).toHaveValue('I am good boy');
        console.log(await inputLocator.inputValue());

        //Or Alternative approach 
        await inputLocator?.fill("I am good ");
        inputLocator.focus();
        await page.keyboard.press("End");
        inputLocator.type("boy");
        await expect(inputLocator).toHaveValue('I am good boy');
        console.log(await inputLocator.inputValue());

    })

    test("What is inside the text box", async ({ page }) => {
        let content = await page.getAttribute("id=getMe", "value");
        console.log(content)
        expect(content).toBe("ortonikc");
    })
    test("Clear the text", async ({ page }) => {

        await page.fill("#clearMe", "");
        expect(page.locator("#clearMe")).toBeEmpty();
    })
    test("Confirm edit field is disabled", async ({ page }) => {

        expect(page.locator("#noEdit")).toBeDisabled();
    })
    test("Confirm text is readonly", async ({ page }) => {

        let notEditableField = page.locator("#dontwrite");
        expect(notEditableField).not.toBeEditable();

    })
});