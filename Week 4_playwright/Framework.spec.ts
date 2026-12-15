import {test,expect} from "@playwright/test";

test('Launching with Framwork', async({page})=>{
    await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm')
    const launchframe=page.frameLocator('#iframeResult')
    page.on('dialog', async dialog => {

        switch (dialog.type()) {

            case 'confirm':
                await dialog.accept();
                break;

            default:
                await dialog.dismiss();
                break;
        }

    });
   
    await launchframe.locator("//button[text()='Try it']").click()
    await expect(launchframe.locator("#demo")).toContainText("You pressed OK!")
    await page.waitForLoadState()
    
})

