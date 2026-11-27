import test, { expect, Page } from "@playwright/test";
import { CheckoutInformationPage } from "../page-objects/checkoutInformationPage";
import { ProductPage } from "../page-objects/productPage";
import { CartPage } from "../page-objects/cartPage";
import { CheckoutOverviewPage } from "../page-objects/checkoutOverviewPage"
import { ProductDetailsPage } from "../page-objects/productDetailsPage";
import { CheckoutCompletePage } from "../page-objects/checkoutCompletePage";


let checkoutInformationPage: CheckoutInformationPage
let productPage: ProductPage
let cartPage: CartPage
let checkoutOverviewPage: CheckoutOverviewPage
let productDetailsPage: ProductDetailsPage
let checkoutCompletePage: CheckoutCompletePage
test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/inventory.html")
    await expect(page).toHaveURL(/inventory\.html/)
    checkoutInformationPage = new CheckoutInformationPage(page)
    productPage = new ProductPage(page)
    cartPage = new CartPage(page)
    checkoutOverviewPage = new CheckoutOverviewPage(page)
    productDetailsPage = new ProductDetailsPage(page)
    checkoutCompletePage = new CheckoutCompletePage(page)
})

test("Cancel checkout", async ({ page }) => {
    await checkoutInformationPage.goToCheckout()
    await checkoutInformationPage.cancelButton.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
})

test("Continue checkout with valid information", async ({ page }) => {
    await checkoutInformationPage.goToOverview("gala", "sekulovska", "1000")
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
})

test("Continue checkout with empty information", async ({ }) => {
    await checkoutInformationPage.goToCheckout()
    await checkoutInformationPage.continueButton.click()
    await expect(checkoutInformationPage.alert).toHaveText("Error: First Name is required")
})

test("Continue checkout with empty first name", async ({ }) => {
    await checkoutInformationPage.goToCheckout()
    await checkoutInformationPage.fillCheckoutForm("", "as", "100");
    await checkoutInformationPage.continueButton.click()
    await expect(checkoutInformationPage.alert).toHaveText("Error: First Name is required")
    await expect(checkoutInformationPage.firstNameField).toHaveClass("input_error form_input error")
})

test("Continue checkout with empty last name", async ({ }) => {
    await checkoutInformationPage.goToCheckout()
    await checkoutInformationPage.fillCheckoutForm("z", "", "100")
    await checkoutInformationPage.continueButton.click()
    await expect(checkoutInformationPage.alert).toHaveText("Error: Last Name is required")
    await expect(checkoutInformationPage.lastNameField).toHaveClass("input_error form_input error")
})

test("Continue checkout with empty postal code", async ({ }) => {
    await checkoutInformationPage.goToCheckout()
    await checkoutInformationPage.fillCheckoutForm("z", "z")
    await checkoutInformationPage.continueButton.click()
    await expect(checkoutInformationPage.alert).toHaveText("Error: Postal Code is required")
    await expect(checkoutInformationPage.zipCodeField).toHaveClass("input_error form_input error")
})

test("Dismiss the error message", async ({ }) => {
    await checkoutInformationPage.goToCheckout()
    await checkoutInformationPage.continueButton.click()
    await expect(checkoutInformationPage.alert).toHaveText("Error: First Name is required")
    await checkoutInformationPage.alertCloseButton.click()
    await expect(checkoutInformationPage.alert).not.toBeVisible()
    await expect(checkoutInformationPage.alertCloseButton).toHaveCount(0)
})

test("Reset checkout information", async ({ page }) => {
    await checkoutInformationPage.goToCheckout()
    await checkoutInformationPage.fillCheckoutForm("z", "z", "1")
    await checkoutInformationPage.cancelButton.click()
    await expect(page).toHaveURL(/cart\.html/)
    await cartPage.checkoutButton.click()
    await expect(page).toHaveURL(/checkout-step-one\.html/)
    await expect(checkoutInformationPage.firstNameField).toBeEmpty()
    await expect(checkoutInformationPage.lastNameField).toBeEmpty()
    await expect(checkoutInformationPage.zipCodeField).toBeEmpty()
})

test("Verify product information", async ({ }) => {
    await productPage.addProductsToCart(
        ["Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Onesie"]
    )
    await checkoutInformationPage.goToOverview()
    await expect(checkoutOverviewPage.itemsNames()).toHaveText([
        "Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Onesie"
    ])
    await expect(checkoutOverviewPage.itemsDesc()).toContainText([
        "carry.allTheThings()", "A red light isn't the desired", "Rib snap infant onesie for the junior"
    ])
    await expect(checkoutOverviewPage.itemsQuantity()).toHaveText([
        "1", "1", "1"
    ])
    await expect(checkoutOverviewPage.itemsPrice()).toHaveText([
        "$29.99", "$9.99", "$7.99"
    ])
})

test("Verify payment, shipping information and price", async ({ }) => {
    await productPage.addProductsToCart(
        ["Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Onesie"]
    )
    await checkoutInformationPage.goToOverview()
    await expect(checkoutOverviewPage.paymentInfo()).toHaveText("SauceCard #31337")
    await expect(checkoutOverviewPage.shippingInfo()).toHaveText("Free Pony Express Delivery!")
    await expect(checkoutOverviewPage.priceWithoutTax).toHaveText("Item total: $47.97")
    await expect(checkoutOverviewPage.tax).toHaveText("Tax: $3.84")
    await expect(checkoutOverviewPage.totalPrice).toHaveText("Total: $51.81")
})

test("Cancel checkout overview", async ({ page }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click()
    await checkoutInformationPage.goToOverview()
    await checkoutOverviewPage.cancelButton.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

test("Navigate to a product from Checkout Overview", async ({ page }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click()
    await checkoutInformationPage.goToOverview()
    await checkoutOverviewPage.itemName("Sauce Labs Backpack").click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory-item.html?id=4")
    await expect(productDetailsPage.name).toHaveText("Sauce Labs Backpack")
    await expect(productDetailsPage.description).toContainText("streamlined Sly Pack that melds")
    await expect(productDetailsPage.price).toHaveText("$29.99")
    await expect(productDetailsPage.image).toBeVisible()
})

test("Finish checkout and verify empty cart", async ({ page }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click()
    await checkoutInformationPage.goToOverview()
    await checkoutOverviewPage.finishButton.click()
    await expect(page).toHaveURL(/checkout-complete\.html/)
    await expect(checkoutCompletePage.title).toHaveText("Checkout: Complete!")
    await expect(checkoutCompletePage.header).toHaveText("Thank you for your order!")
    await expect(checkoutCompletePage.text).toContainText("Your order has been dispatched")
    await productPage.shoppingCartLink.click()
    await expect(page).toHaveURL(/cart\.html/)
    await expect(cartPage.items).toHaveCount(0)
})

test("Finish checkout and click back home", async ({ page }) => {
    await productPage.addToCartButton("Sauce Labs Backpack").click()
    await checkoutInformationPage.goToOverview()
    await checkoutOverviewPage.finishButton.click()
    await expect(page).toHaveURL(/checkout-complete\.html/)
    await expect(checkoutCompletePage.title).toHaveText("Checkout: Complete!")
    await expect(checkoutCompletePage.header).toHaveText("Thank you for your order!")
    await expect(checkoutCompletePage.text).toContainText("Your order has been dispatched")
    await checkoutCompletePage.backButton.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})