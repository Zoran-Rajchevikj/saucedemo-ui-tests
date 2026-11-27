import { Locator, Page } from "@playwright/test";


export class CartPage {
    readonly page: Page
    readonly title: Locator
    readonly items: Locator
    readonly continueShoppingButton: Locator
    readonly checkoutButton: Locator
    constructor(page: Page) {
        this.page = page
        this.title = page.locator(".title")
        this.items = page.locator(".cart_item")
        this.continueShoppingButton = page.getByRole("button", { name: "Continue Shopping" })
        this.checkoutButton = page.getByRole("button", { name: "Checkout" })
    }

    itemName(name: string): Locator {
        return this.page.locator(".inventory_item_name", { hasText: name })
    }
    itemByName(name: string): Locator {
        return this.items.filter({ has: this.itemName(name) })
    }
    itemsNames():Locator{
        return this.items.locator(".inventory_item_name")
    }
}