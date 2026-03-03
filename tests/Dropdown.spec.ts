import { test, expect } from '@playwright/test';

test('dropdown check', async ({ page }) => {
    //Launch letcode
    await page.goto('https://letcode.in/');

    //verify that you are on landingPage
    await expect.soft(page.getByText('LetCode with Koushik')).toBeVisible();

    //Click on Explore Workspace
    await page.getByText("Explore Workspace").click();

    //Verify that you are on PracticePage
    await expect.soft(page.getByRole('heading', {name:'Ready to be a Pro Engineer?'})).toBeVisible();

    //Verify that Select feature is visible on page
    await expect.soft(page.getByText("Select", { exact: true })).toBeVisible();

    //Verifty the current URL, should be on test page
    await expect.soft(page).toHaveURL('https://letcode.in/test');

    //Click on dropdown
    await page.getByRole('link', {name:'Drop-Down'}).click();

    //Verify that Current URL is landed on dropdown page
    await expect.soft(page).toHaveURL('https://letcode.in/dropdowns');

    //Verify that DropDown text is visible on page
    await expect.soft(page.getByRole('heading', {name:'Dropdown'})).toBeVisible();

    //Select Apple from dropDown
    await page.locator("#fruits").selectOption({ label: 'Apple' });

    const successText =  await page.locator("//div[@class='notification is-success']").textContent();

    //verify the scuess message after selecting Apple
    expect.soft(successText).toBe("You have selected Apple");
    
    //Select multiple heros from dropdown
    await page.locator("#superheros").selectOption([{label:"Ant-Man"}, {label:"The Avengers"}, {label:"Batman"}]);

    //verify the success message after selecting Batman
    expect(page.getByText("You have selected me"));
    
    //Select the last programming language and print all the options
    const languages =  page.locator("#lang");

    const NumberOfLanguages =    languages.locator('option')

   let lang = await NumberOfLanguages.count();

    for(let i=0; i<lang; i++){
        console.log(await NumberOfLanguages.nth(i).textContent());        
    }
    console.log(await NumberOfLanguages.nth(lang-1).textContent());

    //Select India using value & print the selected value
    let country =  page.locator("#country");
    await country.selectOption({value : 'India'});
});
