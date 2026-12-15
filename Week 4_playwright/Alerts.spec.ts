import {test,expect} from "@playwright/test";

test('Learn to handle alert',async({page})=>{
    page.on ('dialog',async(alert)=>{

        const message=alert.message()
        console.log(message)
        const alerttype=alert.type()
        console.log(alerttype)
        switch(alerttype){
            case "confirm":
            await alert.accept();
            break;
            case "prompt":
                await alert.accept('Playwright');
                break;
            default:
                await alert.accept();
        }
    })
    await page.goto('https://www.leafground.com/alert.xhtml')
    await page.locator("(//span[text()='Show'])[1]").click()
    await page.waitForTimeout(3000)

    await page.locator("(//span[text()='Show'])[2]").click()
    await page.waitForTimeout(3000) 
    
    await page.locator("(//span[text()='Show'])[5]").click()
    let promptalert=await page.locator('#confirm_result').innerText()
    console.log(promptalert);
    expect(page.locator('#confirm_result')).toContainText('User entered name as: Playwright')
    await page.waitForTimeout(3000)

    })