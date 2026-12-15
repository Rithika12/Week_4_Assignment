import test from "@playwright/test";
test('Using locator',async({page})=>{
    await page.goto('https://leaftaps.com/opentaps/control/main')
    //using getbytext()
    const username=page.getByText('Username',{exact:true})
    await username.fill('democsr2')
    //using getbylabel
    const password=page.getByLabel('Password',{exact:true})
    await password.fill('crmsfa')
    //using getbytext()
    await page.getByText('Login',{exact:true}).click()
    await page.getByText('CRM/SFA',{exact:true}).click()
    //using getbyRole()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('link',{name:'Create Lead'}).click()


})