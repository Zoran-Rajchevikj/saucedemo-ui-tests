import { Locator, Page } from "@playwright/test";

export class LoginPage {
    readonly page: Page
    readonly alert: Locator
    readonly usernameField: Locator
    readonly passwordField: Locator
    readonly loginButton: Locator
    readonly errorButton: Locator
    constructor(page: Page) {
        this.page = page;
        this.alert = page.getByRole("alert")
        this.usernameField = page.getByPlaceholder("Username")
        this.passwordField = page.getByPlaceholder("Password")
        this.loginButton = page.locator("#login-button")
        this.errorButton = this.alert.locator(".error-button")
    }
    async goto() {
        await this.page.goto("https://www.saucedemo.com/")
    }
    async login(username: string, password: string) {
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }
}