import{test,expect} from "@playwright/test"

test.use({
    viewport:{width:1020, height:800}
})

test('skiplogincrmsfa', async({page}) =>{

await page.goto("https://leaftaps.com/opentaps/control/main")

// Verify login page is not displayed
await expect(page.locator('#username')).not.toBeVisible()

// Verify authenticated page
await expect(page.getByText('CRM/SFA', {exact: true})).toBeVisible()

// Click CRM/SFA
await page.locator('//a[contains(text(),"CRM/SFA")]').click()

// Verify URL
await expect(page).toHaveURL(/crmsfa/)

// Verify login page is not displayed
await expect(page.locator('#username')).not.toBeVisible()


})