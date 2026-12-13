import { expect, test } from "@playwright/test";
import { log } from "console";
import dotenv from 'dotenv';
dotenv.config({path:'./utils/data/.env'});

test("Multiple Windows Handling", async ({page,context}) => {

    //Login to leaftaps and mergin leads
    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.getByLabel('Username').fill(process.env.LT_USERNAME!);
    await page.getByLabel('Password').fill(process.env.LT_PASSWORD!);
    await page.getByRole('button', {name:'Login'}).click();
    await page.getByRole('link',{name:'CRM/SFA'}).click();
    await page.getByRole('link',{name:'Leads'}).click();
    await page.getByRole('link',{name:'Merge Leads'}).click();
      
    const parentWindow = page;   //Parent window
    const fromLeadPromise = context.waitForEvent('page'); //promise for child 1
    await parentWindow.getByRole('img',{name:'Lookup'}).nth(0).click();

    const fromLeadWindow = await fromLeadPromise; //child window 1
    await fromLeadWindow.waitForLoadState('domcontentloaded');
    await fromLeadWindow.locator("a.linktext").first().click();
    await parentWindow.bringToFront();

    const toLeadPromise = context.waitForEvent('page'); //promise for child 2
    await parentWindow.getByRole('img',{name:'Lookup'}).nth(1).click();

    const toLeadWindow = await toLeadPromise; //child window 2
    await toLeadWindow.waitForLoadState('domcontentloaded');
    await toLeadWindow.locator('a.linktext').first().waitFor({ state: 'visible' });
    //console.log(await toLeadWindow.locator('a.linktext').allTextContents());
    await toLeadWindow.locator('a.linktext').nth(5).click(); //Position nth(5) was found by using the method 'allTextContents()'
    await parentWindow.bringToFront();
    
    //Alert handling
    page.on("dialog",async (alert) => {
        console.log(alert.type());
        console.log(alert.message());
        await alert.accept();
     })
    await parentWindow.locator('a.buttonDangerous').click();

    const pageTitle = await parentWindow.title();
    console.log(pageTitle);
    await expect(parentWindow).toHaveTitle('View Lead | opentaps CRM'); //Asserted the title of the page

})