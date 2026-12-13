import {expect,test} from "@playwright/test";
import path from "path";

test("Multiple File Upload", async ({page}) => {
    await page.goto("https://www.leafground.com/file.xhtml");
    const fileUpload = page.locator("(//input[@type='file'])[2]");
    await fileUpload.setInputFiles([
        path.join("files","Tiger.jpg"),
        path.join("files","xsrbike.jfif")]); //Uploaded two image files

        //Validating the added files
        const uploadedFiles = page.locator('.ui-fileupload-filename:visible')
        await expect(uploadedFiles).toHaveText(["Tiger.jpg","xsrbike.jfif"]);
     
        // Verify both files are selected
        await expect(uploadedFiles).toHaveCount(2);

        //Clicking on upload
        await page.getByRole('button', {name:'Upload'}).click();

        // Verify image upload
        await expect(
         page.getByText('Tiger.jpg is uploaded.').or(page.getByText('xsrbike.jfif is uploaded.'))).toBeVisible();
  })
