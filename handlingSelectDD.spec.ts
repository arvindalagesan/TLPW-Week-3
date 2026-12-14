import{test,expect} from "@playwright/test"

test('Handling Select DD', async({page}) => {

await page.goto("https://www.telerik.com/contact")

// Select General Inquiries by value
await page.locator('select[id=Dropdown-1]').selectOption({value:'General Inquiries'})

// Select DevCraft by Label
await page.locator('select[id=Dropdown-2]').selectOption({label:'DevCraft'})

// Select Afghanistan by Index
await page.locator('select[id=Country-1]').selectOption({index:2})

//Verify General Inquiries
await expect(page.locator('#Dropdown-1 option:checked')).toHaveText('General Inquiries')

//Verify DevCraft
await expect(page.locator('#Dropdown-2 option:checked')).toHaveText('DevCraft')

//Verify Afghanistan
await expect(page.locator('#Country-1 option:checked')).toHaveText('Afghanistan')






})