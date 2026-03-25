import { test, expect } from '@playwright/test';


test.describe("Verify DropDown feature", async () => {

    test.beforeEach(async ({ page }) => {

        await page.goto("https://letcode.in/test/");

        await page.locator(":text-is(' Drop-Down ')").click();

    });


    test("Select the apple using visible text", async ({ page }) => {

        let fruitsDropDown = page.locator("#fruits")

        await fruitsDropDown.selectOption('Apple');

        await page.selectOption('#fruits', { label: 'Apple' });

        await expect(page.getByText("You have selected Apple")).toBeVisible();

    });



    test("Select your super hero's", async ({ page }) => {

        let superHeroDropDown = page.locator('#superheros');

        await superHeroDropDown.selectOption('Superman');

        await expect(page.getByText("You have selected Superman")).toBeVisible();



    });



    test("Select the last programming language and print all the options", async ({ page }) => {

        let lastLanguage = await page.locator('#lang option').last().textContent();

        await page.selectOption('#lang', lastLanguage!);// lastLanguage! means lastLanguage is not null and for sure it returns some value.

        expect(lastLanguage).toBe('C#');



    });

    test("Select the last programming language and print all the options-Second way", async ({ page }) => {

        let languages = await page.locator('#lang option').allTextContents();

        // console.log(languages);

        // console.log(languages[languages.length - 1]);

        expect(languages[languages.length - 1]).toBe('C#');

    });

    test("Select India using value & print the selected value", async ({ page }) => {

        let Countries = page.locator("#country");
        await Countries.selectOption({ value: 'India' });
        let selectedCountry  = await Countries.locator('option:checked').textContent();
        await expect(selectedCountry).toBe('India');

    });

})