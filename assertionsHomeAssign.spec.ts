    import{test, expect} from "@playwright/test"

    test('Home Assignment Assertions', async({page}) => {

    // Navigate to the page
    await page.goto('https://leafground.com/input.xhtml')

    // Validate the Disabled Textbox
    let disabled_box = page.getByPlaceholder("Disabled")

    await expect(disabled_box).toBeDisabled()

    console.log("disabled textbox validation successful")

    //Validate the Enabled Textbox
    let enabled_TB = page.locator('//label[text()="Username"]')

    await expect(enabled_TB).toBeEditable()

    await enabled_TB.fill("Arvind")

    console.log("Enabled textbox validation successful")

    //Soft Assertion Practice
    let soft_assert = page.locator('//input[@value="Can you clear me, please?"]')

    await expect.soft(soft_assert).toBeDisabled()

    console.log("is the textbox disabled:", await soft_assert.isDisabled())

    //Fill Data
    let newdaata = page.locator('//label[text()="Username"]')

    await newdaata.fill("Alagesan")

    console.log(await newdaata.inputValue())

    })