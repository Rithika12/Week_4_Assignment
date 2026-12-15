import {expect,test} from "@playwright/test";

test('Creating Alert',async({page})=>{
    await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm')
    const alert_message=page.frameLocator('#iframeResult')
    page.on('dialog',async alert=>{
        switch(alert.type()){
            case 'confirm':
            await alert.accept();
            break;
            default:
                await alert.dismiss();
            break;
        }
        
    });

    await alert_message.locator("//button[text()='Try it']").click()
    await expect(alert_message.locator("#demo")).toContainText("You pressed OK!")
    await page.waitForLoadState()


})