import test, { expect } from "@playwright/test";
import { LoginPage } from "../page-objects/loginPage";

test.use({
    storageState: {
        cookies: [],
        origins: [],
    },
});

let loginPage: LoginPage

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    await loginPage.goto()

})

test("Login with valid credentials", async ({ page }) => {
    await loginPage.login("standard_user", "secret_sauce")
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await expect(page.locator(".title")).toHaveText("Products");
})

test("Login with empty username and password", async ({ page }) => {

    await loginPage.login("", "")
    await expect(loginPage.alert).toHaveText("Epic sadface: Username is required")
    await expect(page).toHaveURL("https://www.saucedemo.com/");
})

test("Login with empty username", async ({ page }) => {
    await loginPage.login("", "pass")
    await expect(loginPage.alert).toHaveText("Epic sadface: Username is required")
    await expect(page).toHaveURL("https://www.saucedemo.com/");
})

test("Login with empty password", async ({ page }) => {
    await loginPage.login("standard_user", "")
    await expect(loginPage.alert).toHaveText("Epic sadface: Password is required")
    await expect(page).toHaveURL("https://www.saucedemo.com/");
})

test("Login with invalid username and empty password", async ({ page }) => {

    await loginPage.login("invalid", "");
    await expect(loginPage.alert).toHaveText("Epic sadface: Password is required")
    await expect(page).toHaveURL("https://www.saucedemo.com/");
})

test("Login with invalid username and password", async ({ page }) => {
    await loginPage.login("invalid", "invalidpass");
    await expect(loginPage.alert).toHaveText("Epic sadface: Username and password do not match any user in this service")
    await expect(page).toHaveURL("https://www.saucedemo.com/");
})

test("Invalid credentials and dismissing the error message", async ({ page }) => {
    await loginPage.login("invalid", "invalidpass");
    await expect(loginPage.alert).toHaveText("Epic sadface: Username and password do not match any user in this service")
    await loginPage.errorButton.click()
    await expect(loginPage.alert).not.toBeVisible();
    await expect(page).toHaveURL("https://www.saucedemo.com/");
})