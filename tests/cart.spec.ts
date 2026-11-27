import test, { expect } from "@playwright/test";
import { ProductPage } from "../page-objects/productPage";
import { CartPage } from "../page-objects/cartPage";
import { ProductDetailsPage } from "../page-objects/productDetailsPage";

let productPage: ProductPage
let cartPage: CartPage
let productDetailsPage: ProductDetailsPage
test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/inventory.html");
    productPage = new ProductPage(page);
    cartPage = new CartPage(page)
    productDetailsPage = new ProductDetailsPage(page)
})

test("Open empty cart", async ({ }) => {
    await productPage.goToCart();
    await expect(cartPage.title).toHaveText("Your Cart")
    await expect(cartPage.items).toHaveCount(0);
})

test("Continue shopping", async ({ page }) => {
    await productPage.goToCart();
    await expect(cartPage.title).toHaveText("Your Cart")
    await cartPage.continueShoppingButton.click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(productPage.title).toBeVisible()
})

test("Checkout button on empty cart", async ({ page }) => {
    await productPage.goToCart();
    await expect(cartPage.title).toHaveText("Your Cart")
    await cartPage.checkoutButton.click();
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
    await expect(page.locator(".title", { hasText: "Checkout: Your Information" })).toBeVisible()
})

test("Add one product and verify it appears in the cart", async ({ }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click();
    await productPage.goToCart();
    await expect(cartPage.title).toHaveText("Your Cart")
    const backpack = cartPage.itemByName("Sauce Labs Backpack")
    await expect(backpack.locator(".inventory_item_name")).toHaveText("Sauce Labs Backpack")
    await expect(backpack.locator(".cart_quantity")).toHaveText("1");
    await expect(backpack.locator(".inventory_item_desc")).toContainText("carry.allTheThings() with the");
    await expect(backpack.locator(".inventory_item_price")).toHaveText("$29.99")
    await expect(backpack.locator(".inventory_item_price")).toBeVisible()
    await expect(cartPage.items).toHaveCount(1);
})

test("Removing a product", async ({ }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click();
    await productPage.goToCart();
    await expect(cartPage.title).toHaveText("Your Cart")
    const backpack = cartPage.itemByName("Sauce Labs Backpack")
    await backpack.getByRole("button", { name: "Remove" }).click();
    await expect(cartPage.items).toHaveCount(0);
    await expect(productPage.shoppingCartBadge).not.toBeVisible();
    await expect(productPage.shoppingCartBadge).toHaveCount(0);
})


test("Add multiple products", async ({ }) => {
    await productPage.addProductsToCart([
        "Sauce Labs Backpack",
        "Sauce Labs Bike Light",
        "Sauce Labs Bolt T-Shirt"
    ]);
    await productPage.goToCart();
    await expect(cartPage.title).toHaveText("Your Cart")
    await expect(cartPage.items).toHaveCount(3)
    await expect(cartPage.itemsNames()).toHaveText([
        "Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Bolt T-Shirt"
    ])
    await expect(productPage.shoppingCartBadge).toHaveText("3");
})

test("Removing one product from cart containing multiple products", async ({ page }) => {
    await productPage.addProductsToCart([
        "Sauce Labs Backpack",
        "Sauce Labs Bike Light",
        "Sauce Labs Bolt T-Shirt"
    ]);
    await productPage.goToCart();
    await expect(cartPage.title).toHaveText("Your Cart")

    await expect(cartPage.items).toHaveCount(3)
    await expect(cartPage.itemsNames()).toHaveText([
        "Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Bolt T-Shirt"
    ])
    await expect(productPage.shoppingCartBadge).toHaveText("3");
    const bikeLight = cartPage.itemByName("Sauce Labs Bike Light")
    await bikeLight.getByRole("button", { name: "Remove" }).click();
    await expect(productPage.shoppingCartBadge).toHaveText("2");
    await expect(cartPage.itemsNames()).toHaveText([
        "Sauce Labs Backpack", "Sauce Labs Bolt T-Shirt"
    ])
    await expect(cartPage.itemByName("Sauce Labs Bike Light")).not.toBeVisible()
    await expect(cartPage.items.filter({ hasText: "Sauce Labs Bike Light" })).toHaveCount(0);
})

test("Cart state persists after clicking Continue Shopping", async ({ page }) => {
    await productPage.addProductsToCart([
        "Sauce Labs Backpack",
        "Sauce Labs Bike Light",
        "Sauce Labs Bolt T-Shirt"
    ]);
    await productPage.goToCart()
    await cartPage.continueShoppingButton.click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(productPage.shoppingCartBadge).toHaveText("3");
    await expect(productPage.productCards.filter({ hasText: "Remove" }).locator(".inventory_item_name")).toHaveText([
        "Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Bolt T-Shirt"
    ])
    await expect(page.getByRole("button", { name: "Remove" })).toHaveCount(3);
})

test("Navigate to a product from the cart", async ({ page }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click();
    await productPage.goToCart()
    await cartPage.itemName("Sauce Labs Backpack").click();
    await expect(page).toHaveURL(/https:\/\/www\.saucedemo\.com\/inventory-item\.html\?.*/);
    await expect(productDetailsPage.name).toHaveText("Sauce Labs Backpack")
    await expect(productDetailsPage.description).toContainText("carry.allTheThings()")
    await expect(productDetailsPage.price).toHaveText("$29.99")
    await expect(productDetailsPage.image).toBeVisible()
})