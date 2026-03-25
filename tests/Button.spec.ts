import { expect, test } from 'playwright/test';



test.describe("Verify Button feature", async () => {

    test.beforeEach(async ({ page }) => {

        await page.goto("https://letcode.in/button");

    });



    test("Goto Home and come back here using driver command", async ({ page }) => {

        await page.getByText("Goto Home").first().click();

        expect(page.url()).toBe('https://letcode.in/');

        expect(page.getByRole('heading', { name: " LetCode with Koushik " })).toBeVisible();

    });



    test("Get the X & Y co-ordinates", async ({ page }) => {

        let Button_locator = page.getByRole('button', { name: "Find Location" });

        let btn_location = await Button_locator.boundingBox();

        console.log("X co-ordinate is : " + btn_location?.x);

        console.log("Y co-ordinate is : " + btn_location?.y);

    });



    test("Find the color of the button and write an assertion", async ({ page }) => {

        const color = await page.locator('#color').evaluate(el =>

            window.getComputedStyle(el).backgroundColor

        );

        console.log('Button color:', color);

        expect(color).toBe('rgb(42, 157, 144)');

    });



    test("Find the height and width of the button", async ({ page }) => {



        let btn_heightWidth = await page.getByRole('button', { name: "How tall & fat I am?" }).boundingBox();

        console.log("Height of the button is :" + btn_heightWidth?.height);

        console.log("Width of the button is :" + btn_heightWidth?.width);

    });



    test("verify button is disabled or not", async ({ page }) => {

        const isDisabled = page.getByRole('button', { name: 'Disabled' });

        await expect.soft(isDisabled).toBeDisabled();

    });



    test("verify Click and Hold Button functionality", async ({ page }) => {

        const ButtonHold = page.getByRole('heading', { name: " Button Hold!" });

        await expect(ButtonHold).toBeVisible();

        await ButtonHold.hover();

        await page.mouse.down();

        await page.waitForTimeout(3000);

        await page.mouse.up();

        await expect(page.getByRole('heading', { name: " Button has been long pressed" })).toBeVisible();

    });

});



