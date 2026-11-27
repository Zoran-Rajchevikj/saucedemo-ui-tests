import { Locator, Page } from "@playwright/test";

export class ProductDetailsPage {
    readonly page: Page
    readonly name: Locator
    readonly description: Locator
    readonly price: Locator
    readonly image: Locator
    readonly backButton: Locator


    constructor(page: Page) {
        this.page = page
        this.name = page.locator(".inventory_details_name");
        this.description = page.locator(".inventory_details_desc")
        this.price = page.locator(".inventory_details_price")
        this.image = page.locator(".inventory_details_img")
        this.backButton = page.locator("#back-to-products");

    }

}