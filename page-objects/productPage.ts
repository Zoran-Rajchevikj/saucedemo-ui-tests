import { expect, Locator, Page } from "@playwright/test";


export class ProductPage {
    readonly page: Page
    readonly selectForSorting: Locator
    readonly productName: Locator
    readonly productPrice: Locator
    readonly productCards: Locator
    readonly title: Locator
    readonly shoppingCartBadge: Locator
    readonly shoppingCartLink: Locator
    constructor(page: Page) {
        this.page = page;
        this.selectForSorting = page.locator(".product_sort_container")
        this.productName = page.locator(".inventory_item_name")
        this.productPrice = page.locator(".inventory_item_price")
        this.productCards = page.locator(".inventory_item")
        this.title = page.locator(".title")
        this.shoppingCartBadge = page.locator(".shopping_cart_badge");
        this.shoppingCartLink = page.locator(".shopping_cart_link")
    }
    productCard(name: string): Locator {
        return this.productCards.filter({ has: this.productByName(name) })
    }

    addToCartButton(name: string): Locator {
        return this.productCard(name).getByRole("button", { name: "Add to cart" })
    }
    removeFromCartButton(name: string): Locator {
        return this.productCard(name).getByRole("button", { name: "Remove" })
    }

    productByName(name: string): Locator {
        return this.productName.filter({ hasText: name })
    }
    productByAltText(name: string): Locator {
        return this.page.getByAltText(name);
    }
    async addProductsToCart(productNames: string[]) {
        for (const name of productNames) {
            await this.addToCartButton(name).click();
        }
    }
    async goToCart() {
        await this.shoppingCartLink.click();
        await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
    }

}