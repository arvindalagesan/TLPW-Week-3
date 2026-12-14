import{test,expect} from "@playwright/test"

test('Assertions Practice', async({page}) => {

//launch the broswer
await page.goto("https://leafground.com/input.xhtml")

//Validate the disabled textbox
let disabled_TB = await page.getByPlaceholder('Disabled')

await expect(disabled_TB).toBeDisabled()

//printing the value
console.log("disabled textbox validation successfully")

//Validate an Enabled Textbox

let enabled_TextBox = page.locator('//label[text()="Username"]')

await expect(enabled_TextBox).toBeEditable()

await enabled_TextBox.fill("Arvind")

console.log("Enabled textbox validation successfully")

//Soft Assertion practice
let soft_assert = page.locator('//input[@value="Can you clear me, please?"]')

await expect.soft(soft_assert).toBeDisabled()

console.log("Is textbox disabled:", await soft_assert.isDisabled())
//Fill Data
let data = page.locator('//label[text()="Username"]')

await data.fill("Alagesan")

console.log(await data.inputValue())


})