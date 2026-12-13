import { expect, test } from "@playwright/test";
import path from "path";
import dotenv from 'dotenv';
dotenv.config({path:'./utils/data/.env'});

test("File Upload", async ({page,context}) => {
    test.setTimeout(60000);

    //Login to Salesforce account
    await page.goto(<string>process.env.SF_URL);
    await page.getByPlaceholder("Enter your email address...").fill(process.env.SF_USERNAME!);
    await page.locator("//button[text() = 'Continue']").click();
    await page.getByLabel("password").nth(1).fill(process.env.SF_PASSWORD!);
    await page.locator("//button[text() ='Log In']").click();

    //Launching the app
    await page.getByTitle("App Launcher").nth(0).click();
    await page.locator("//button[text()='View All']").click();
    await page.waitForLoadState('domcontentloaded');
    await page.getByPlaceholder("Search apps or items...").fill("Accounts");
    await page.waitForLoadState('domcontentloaded');

    //New account creation
    await page.locator("//mark[text()='Accounts']").click();
    await page.locator("//div[text()='New']").click();
    await page.getByRole('textbox',{name:'Account Name'}).fill("Karthikeyan");
    await page.locator("(//span[text()='--None--'])[1]").click();
    await page.locator("(//span[text()='Warm'])[1]").click();
    await page.getByRole('combobox',{name:'Type'}).click();
    await page.locator("(//span[text()='Prospect'])[1]").click();
    await page.getByRole('combobox',{name:'Industry'}).click();
    await page.locator("(//span[text()='Banking'])[1]").click();
    await page.getByRole('combobox',{name:'Ownership'}).click();
    await page.locator("(//span[text()='Public'])[1]").click();
    await page.locator("(//button[text()='Save'])[2]").click();

    //Account creation confirmation
    await expect(page.getByText('Account "Karthikeyan" was created.')).toBeVisible();
    await page.waitForLoadState('domcontentloaded');
    
    //File uploading
    await page.getByRole('button',{name:'Upload Files Or drop files'}).setInputFiles(path.join('files','Tiger.jpg'));
    await page.waitForLoadState('domcontentloaded');
    await page.locator("//span[text()='Done']").click();

    // Verify uploaded file
    await expect(page.getByText('1 file was added to the Account.')).toBeVisible();
})