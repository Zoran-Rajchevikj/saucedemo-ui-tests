# SauceDemo UI Automation Tests

## Overview

This project contains automated UI tests for [SauceDemo](https://www.saucedemo.com/), an e-commerce demo application.

The tests are written using **Playwright with TypeScript** and follow the **Page Object Model (POM)** design pattern.

The goal of this project is to practice modern UI test automation, improve test maintainability, and validate the main user workflows of an e-commerce application.

## Technologies

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)

## Project Structure

```text
saucedemo-ui-tests/
├── page-objects/
│   ├── cartPage.ts
│   ├── checkoutCompletePage.ts
│   ├── checkoutInformationPage.ts
│   ├── checkoutOverviewPage.ts
│   ├── loginPage.ts
│   ├── productDetailsPage.ts
│   └── productPage.ts
├── tests/
│   ├── auth.setup.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   ├── login.spec.ts
│   └── products.spec.ts
├── playwright/
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Test Coverage

The automated tests cover the following areas:

- **Authentication:** Login scenarios and validation of invalid credentials.
- **Products:** Product listing, sorting, product details, and navigation.
- **Shopping Cart:** Adding and removing products, cart contents, and cart state.
- **Checkout:** Form validation, checkout overview, order completion, and navigation.

## Browser Coverage

Tests are configured to run against:

- Chromium
- Firefox
- WebKit

## Installation

Clone the repository:

```bash
git clone https://github.com/Zoran-Rajchevikj/saucedemo-ui-tests.git
```

Navigate to the project directory:

```bash
cd saucedemo-ui-tests
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
```

```bash
npx playwright test --project=firefox
```

```bash
npx playwright test --project=webkit
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.ts
```

Run tests with the Playwright UI:

```bash
npx playwright test --ui
```

## Reports

After execution, open the HTML test report:

```bash
npx playwright show-report
```

## Author

**Zoran Rajchevikj**

GitHub: [Zoran-Rajchevikj](https://github.com/Zoran-Rajchevikj)
