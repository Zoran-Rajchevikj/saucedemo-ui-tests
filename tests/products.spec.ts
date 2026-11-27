import test, { expect } from "@playwright/test";
import { ProductPage } from "../page-objects/productPage";
import { ProductDetailsPage } from "../page-objects/productDetailsPage";

let productPage: ProductPage;
let productDetailsPage: ProductDetailsPage
test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/inventory.html");
    productPage = new ProductPage(page)
    productDetailsPage = new ProductDetailsPage(page)
})

test("All products are displayed", async ({ }) => {
    await expect(productPage.title).toHaveText("Products");
    await expect(productPage.productCards).toHaveCount(6)
})

test("Products sorted by name A-Z", async ({ }) => {
    await productPage.selectForSorting.selectOption("az")
    const productsNameArray = await productPage.productName.allTextContents()
    const sortedArrayAtoZ = [...productsNameArray].sort((a, b) => a.localeCompare(b))
    await expect(productPage.selectForSorting).toHaveValue("az");
    expect(productsNameArray).toEqual(sortedArrayAtoZ)
})

test("Products sorted by name Z-A", async ({ }) => {
    await productPage.selectForSorting.selectOption("za")
    const productsNameArray = await productPage.productName.allTextContents()
    const sortedArrayZtoA = [...productsNameArray].sort((a, b) => b.localeCompare(a))
    await expect(productPage.selectForSorting).toHaveValue("za");
    expect(productsNameArray).toEqual(sortedArrayZtoA)
})

test("Products sorted by price low to high", async ({ }) => {
    await productPage.selectForSorting.selectOption("lohi")
    const productsPriceArray: number[] = (await productPage.productPrice.allTextContents())
        .map(price => price.replace("$", ""))
        .map(price => Number(price));
    const sortedArrayLowToHigh = [...productsPriceArray].sort((a, b) => a - b)
    await expect(productPage.selectForSorting).toHaveValue("lohi");
    expect(productsPriceArray).toEqual(sortedArrayLowToHigh)
})

test("Products sorted by price high to low", async ({ }) => {
    await productPage.selectForSorting.selectOption("hilo")
    const productsPriceArray: number[] = (await productPage.productPrice.allTextContents())
        .map(price => price.replace("$", ""))
        .map(price => Number(price));
    const sortedArrayHighToLow = [...productsPriceArray].sort((a, b) => b - a)
    await expect(productPage.selectForSorting).toHaveValue("hilo");
    expect(productsPriceArray).toEqual(sortedArrayHighToLow)
})

test("Adding a product to the cart", async ({ }) => {
    await productPage.addToCartButton("Sauce Labs Bike Light").click();
    await expect(productPage.shoppingCartBadge).toHaveText("1")
    await expect(productPage.removeFromCartButton("Sauce Labs Bike Light")).toHaveText("Remove")
    await productPage.addToCartButton("Sauce Labs Backpack").click()
    await expect(productPage.shoppingCartBadge).toHaveText("2")
})
test("Removing a product from the cart", async ({ }) => {
    await productPage.addToCartButton("Sauce Labs Bike Light").click();
    await expect(productPage.shoppingCartBadge).toHaveText("1")
    await expect(productPage.removeFromCartButton("Sauce Labs Bike Light")).toHaveText("Remove")
    await productPage.addToCartButton("Sauce Labs Backpack").click();
    await expect(productPage.shoppingCartBadge).toHaveText("2")
    await productPage.removeFromCartButton("Sauce Labs Bike Light").click()
    await expect(productPage.shoppingCartBadge).toHaveText("1")
    await expect(productPage.addToCartButton("Sauce Labs Bike Light")).toBeVisible()
    await productPage.removeFromCartButton("Sauce Labs Backpack").click()
    await expect(productPage.shoppingCartBadge).not.toBeVisible()
})

test("Open product detail page through title", async ({ page }) => {
    await productPage.productByName("Sauce Labs Backpack").click()
    await expect(page).toHaveURL(/https:\/\/www\.saucedemo\.com\/inventory-item\.html\?id=.*/)
    await expect(productDetailsPage.name).toHaveText("Sauce Labs Backpack")
    await expect(productDetailsPage.description).toContainText("carry.allTheThings() with the sleek")
    await expect(productDetailsPage.price).toHaveText("$29.99");
    await expect(productDetailsPage.backButton).toBeVisible()
    await expect(productDetailsPage.image).toBeVisible();
    await productDetailsPage.backButton.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})

test("Open product detail page through image", async ({ page }) => {
    await productPage.productByAltText("Sauce Labs Fleece Jacket").click()
    await expect(page).toHaveURL(/https:\/\/www\.saucedemo\.com\/inventory-item\.html\?id=.*/)
    await expect(productDetailsPage.name).toHaveText("Sauce Labs Fleece Jacket")
    await expect(productDetailsPage.description).toContainText("It's not every day that you come across a midweight quarter-zip fleece jacket")
    await expect(productDetailsPage.price).toHaveText("$49.99");
    await expect(productDetailsPage.backButton).toBeVisible()
    await expect(productDetailsPage.image).toBeVisible();
    await productDetailsPage.backButton.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})
