import{test,expect} from "@playwright/test"
import { log } from "node:console"

test('ddLeafTaps', async({page}) => {

await page.goto('https://leaftaps.com/opentaps/control/main')

await page.locator('[id=username]').fill("democsr2")

await page.locator('[id=password]').fill('crmsfa')

await page.locator('[value=Login]').click()

await page.locator('[for=crmsfa]').click()

await page.locator('a[href="/crmsfa/control/leadsMain"]').click()

await page.locator('a[href="/crmsfa/control/createLeadForm"]').click()

let ddOption = page.locator('[id=createLeadForm_industryEnumId]>option')

let ddCount = await ddOption.count()

await page.waitForTimeout(2000)

console.log(ddCount);

for(let index=0;index<ddCount;index++){

   let ddElements= await ddOption.nth(index).innerText()
   console.log(ddElements);
   
}












})