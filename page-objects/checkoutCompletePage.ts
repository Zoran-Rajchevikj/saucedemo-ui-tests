import { Locator, Page } from "@playwright/test";


export class CheckoutCompletePage {
    readonly page: Page
    readonly title: Locator
    readonly header: Locator
    readonly text: Locator
    readonly backButton: Locator

    constructor(page: Page) {
        this.page = page
        this.title = page.locator(".title")
        this.header = page.locator(".complete-header")
        this.text = page.locator(".complete-text")
        this.backButton = page.getByRole("button", { name: "Back Home" })
    }

}