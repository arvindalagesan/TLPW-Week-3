//skip login 

import {test, expect} from "@playwright/test"

test.use({

    storageState:"Utils/sflogin.json"
})


test("learn PW locators",async ({page}) => {

await page.goto('https://orgfarm-6d28dcc693-dev-ed.develop.lightning.force.com/lightning/page/home')

//getByTitle()
await page.getByTitle('App Launcher').click()

//await page.getByText('View All').nth(7).click()-this was not working
await page.getByRole('button',{name:"View All Applications"}).click()

//getByPlaceholder

await page.getByPlaceholder('Search apps or items...').fill('Leads')



})