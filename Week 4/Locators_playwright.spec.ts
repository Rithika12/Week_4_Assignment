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
    await page.getByRole('link',{name:'Create Lead'}).click()
    await page.locator('#createLeadForm_companyName').fill('TestLeaf');
    await page.locator('#createLeadForm_firstName').fill('John');
    await page.locator('#createLeadForm_lastName').fill('T');
    await page.locator('#createLeadForm_personalTitle').fill('Mr');
    await page.locator('#createLeadForm_generalProfTitle').fill('Tester');
    await page.locator('#createLeadForm_annualRevenue').fill('500000');
    await page.locator('#createLeadForm_departmentName').fill('Automation');
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('9876543210');
    await page.getByRole('button', { name: 'Create Lead' }).click();
    await expect(page.locator('#viewLead_companyName_sp')).toContainText('TestLeaf');
    await expect(page.locator('#viewLead_firstName_sp')).toHaveText('John');
    await expect(page.locator('#viewLead_lastName_sp')).toHaveText('T');
    await expect(page.locator('#viewLead_statusId_sp')) .toContainText('Assigned')
    await page.waitForLoadState('domcontentloaded');
    const pageTitle = await page.title();
    console.log('Page Title:', pageTitle);
});
