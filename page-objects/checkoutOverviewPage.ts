import { Locator, Page } from "@playwright/test"

export class CheckoutOverviewPage {
    readonly page: Page
    readonly items: Locator
    readonly priceWithoutTax: Locator
    readonly tax: Locator
    readonly totalPrice: Locator
    readonly cancelButton: Locator
    readonly finishButton: Locator

    constructor(page: Page) {
        this.page = page
        this.items = page.locator(".cart_item")
        this.priceWithoutTax = page.locator(".summary_subtotal_label")
        this.tax = page.locator(".summary_tax_label")
        this.totalPrice = page.locator(".summary_total_label")
        this.cancelButton = page.getByRole("button", { name: "Cancel" })
        this.finishButton = page.getByRole("button", { name: "Finish" })
    }

    itemsNames(): Locator {
        return this.items.locator(".inventory_item_name")
    }
    itemsDesc(): Locator {
        return this.items.locator(".inventory_item_desc");
    }
    itemsQuantity(): Locator {
        return this.items.locator(".cart_quantity");
    }
    itemsPrice(): Locator {
        return this.items.locator(".inventory_item_price");
    }
    paymentInfo(): Locator {
        return this.page.locator(".summary_value_label").first()
    }
    shippingInfo(): Locator {
        return this.page.locator(".summary_value_label").nth(1)
    }
    itemName(name: string): Locator {
        return this.page.locator(".inventory_item_name", { hasText: name })
    }
}