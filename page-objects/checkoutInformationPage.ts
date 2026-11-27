import { expect, Locator, Page } from "@playwright/test";


export class CheckoutInformationPage {
    readonly page: Page
    readonly alert: Locator
    readonly firstNameField: Locator
    readonly lastNameField: Locator
    readonly zipCodeField: Locator
    readonly cancelButton: Locator
    readonly continueButton: Locator
    readonly alertCloseButton: Locator

    constructor(page: Page) {
        this.page = page;
        this.alert = page.getByRole("alert")
        this.firstNameField = page.getByPlaceholder("First Name")
        this.lastNameField = page.getByPlaceholder("Last Name")
        this.zipCodeField = page.getByPlaceholder("Zip/Postal Code")
        this.cancelButton = page.getByRole("button", { name: "Cancel" })
        this.continueButton = page.getByRole("button", { name: "Continue" })
        this.alertCloseButton = page.getByRole("button", { name: "Error" })
    }

    async goToCheckout() {
        await this.page.locator(".shopping_cart_link").click()
        await expect(this.page).toHaveURL(/cart\.html/)
        await this.page.getByRole("button", { name: "Checkout" }).click()
        await expect(this.page).toHaveURL(/checkout-step-one\.html/)
        await expect(this.firstNameField).toBeVisible()
    }

    async fillCheckoutForm(first = "", last = "", zip = "") {
        await expect(async () => {
            await this.firstNameField.fill(first)
            await this.lastNameField.fill(last)
            await this.zipCodeField.fill(zip)

            await expect(this.firstNameField).toHaveValue(first, { timeout: 1000 })
            await expect(this.lastNameField).toHaveValue(last, { timeout: 1000 })
            await expect(this.zipCodeField).toHaveValue(zip, { timeout: 1000 })
        }).toPass({ timeout: 10000 })
    }

    async goToOverview(first = "z", last = "z", zip = "1000") {
        await this.goToCheckout()
        await this.fillCheckoutForm(first, last, zip)
        await this.continueButton.click()
        await expect(this.page).toHaveURL(/checkout-step-two\.html/)
        await expect(this.page.locator(".title")).toHaveText("Checkout: Overview")
    }

}