import{test,expect} from '@playwright/test'

test('Ticket_Booking_PVR', async({page}) =>{

// Navigating the URL 
await page.goto("https://www.pvrcinemas.com/")

//Clicking on Cinema
await page.getByText('Cinema',{exact: true}).first().click()

//Clicking on Select Cinema DD
await page.locator("//span[text()='Select Cinema']").click();

await page.getByText('PVR VR Chennai Anna Nagar',{exact: true}).click()

//Clicking on Select Date DD
//await page.locator("//span[text()='Select Date']").click()

await page.locator('//span[contains(.,"13 Dec")]').click()

//Select Cinema
await page.locator('//span[text()="Select Movie"]').click()

await page.locator('//span[contains(text(),"TRAIN")]').click()

//Select Time
await page.locator('//span[text()="11:00 PM"]').click()

//Select Book
await page.locator('button[type="submit"]').click()

//Select Accept
await page.locator('//button[text()="Accept"]').click()

//select seat
await page.locator('span[id="PR.PRIME|D:19"]').click()

////div[@class='seat-flow-custom-scroll']/tr[7]/td[7]/span[text()='18']- use this instead of id

await page.locator('span[id="PR.PRIME|D:20"]').click()

//select proceed
await page.locator('//button[text()="Proceed"]').click()

//print grand total
let grandtotal = page.locator(".grand-tota h6 span")

await expect(grandtotal).toBeVisible()

console.log("Grand Total:" + await grandtotal.innerText())



})