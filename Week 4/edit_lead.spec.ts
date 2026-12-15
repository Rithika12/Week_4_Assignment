import {test,expect} from "@playwright/test";

test('Create a Lead',async({page})=>{
    await page.goto('http://leaftaps.com/opentaps/control/main')
    const username=page.getByLabel('Username',{exact:true})
    await username.fill('Demosalesmanager')
    const password=page.getByText('Password',{exact:true})
    await password.fill('crmsfa')
    await page.getByText('Login',{exact:true}).click()
    await page.getByText('CRM/SFA',{exact:true}).click()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('link',{name:'Find Leads'}).click()
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('textbox',{name:'First name'}).nth(0).fill('John')
    await page.getByRole('button',{name:'Find Leads'}).click()
    await page.locator('a[href="/crmsfa/control/viewLead?partyId=14582"]').nth(1).click();
    await page.getByText('Edit',{exact:true}).click()
    await page.locator('#updateLeadForm_companyName').fill('Accenture')
    await page.locator('#updateLeadForm_annualRevenue').fill('600000');
    await page.locator('#updateLeadForm_departmentName').fill('IT');
    await page.locator('#updateLeadForm_description').fill('Playwright Automation')
    await page.getByRole('button',{name:'Update'}).click()
    await page.waitForLoadState('domcontentloaded');
    //verify
    await expect(page.getByText('Accenture (14582)',{exact:true})).toBeVisible();
    await expect(page.getByText('$600,000.00',{exact:true})).toBeVisible();
    await expect(page.locator('[id="viewLead_departmentName_sp"]')).toHaveText('IT');
    await expect(page.getByText('Assigned')).toBeVisible();
})