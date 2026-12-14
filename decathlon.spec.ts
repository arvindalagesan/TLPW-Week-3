import{test,expect} from "@playwright/test"

test('Decathlon website', async({page}) => {

//Navigate to the URL
await page.goto("https://www.decathlon.in/")

//Verify the Decathlon homepage is displayed
await expect(page).toHaveURL(/decathlon\.in/)

console.log("Decathlon homepage is displayed")

//click on search box and enter Shoes
await page.locator('input[type="search"]').click()

await page.locator('input[type="search"]').fill("Shoes")

await page.locator('(//span[text()="Shoes"])[1]').click()

//Verify the product listing page is diaplyed
await expect(page.getByText('Shoes', { exact: true })).toBeVisible()

console.log("Product listing page is displayed")

//Click on Sport filter dropdown
await page.locator('//span[contains(text(),"Sport")]/ancestor::button').click()

//Select Running 
await page.locator('//span[contains(text(),"Running")]').click()

//select Gender filter dropdown
await page.locator('//span[contains(text(),"Gender")]/ancestor::button').click()

//select Men
await page.locator('//span[contains(text(),"Men")]/ancestor::label').click()

//select size dropdown
await page.locator('//span[contains(text(),"Size")]').click()

//se;ect your size
await page.locator('//span[(text()="10.5")]/ancestor::label').click()

//select Highest Discount
await page.locator('//span[text()="Most relevant"]').click()

await page.locator('//span[contains(text(),"Highest discount")]').click()

//select the product
await page.locator('(//div[contains(text(),"Jogflow 100")])[1]').click()

//span[data-test-id='product-card:product-card:brand']
//select size
await page.locator('//span[text()="10.5"]').click()

//click on add to cart
await page.locator('//button/span[text()="Add to cart"]').click();

//verify the product is added to the cart
await page.locator('//button/span[text()="Go to cart"]').click();

await expect(page.getByText('Cart Items',{exact: true})).toBeVisible()

//verify add to cart page
await expect(page.locator('//span[contains(text(),"Men Running Superior Grip Cushion Shoes, Jogflow 100 - Steel Blue")]')).toBeVisible()

console.log("product added to the cart successfully")









})