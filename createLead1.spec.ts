import{test,expect} from "@playwright/test"

test('createLead1', async({page}) => {

await page.goto("https://leaftaps.com/opentaps/control/main")

await page.locator('input[id="username"]').fill("Demosalesmanager")

await page.locator('input[id="password"]').fill("crmsfa")

await page.locator('input[value="Login"]').click()

await page.locator('//a[contains(text(),"CRM/SFA")]').click()

await page.locator('//a[contains(text(),"Leads")]').click()

await page.locator('//a[contains(text(),"Create Lead")]').click()

await page.locator('//input[@name="companyName" and @class="inputBox"]').fill("abcprivate")

await page.locator('//input[@name="firstName" and @class="inputBox"]').fill("Arvind")

await page.locator('//input[@name="lastName" and @class="inputBox"]').fill("Alagesan")

await page.locator('//input[@id="createLeadForm_personalTitle"]').fill("Mr.")

await page.locator('//input[@id="createLeadForm_generalProfTitle"]').fill("jr")

await page.locator('//input[@id="createLeadForm_annualRevenue"]').fill("1000000")

await page.locator('//input[@id="createLeadForm_departmentName"]').fill("Finance")

await page.locator('//input[@id="createLeadForm_primaryPhoneNumber"]').fill("1234567890")

await page.locator('input[name="submitButton"]').click()

})