# 🎭 Playwright Project

Automated browser tests for the SauceDemo website, built with Playwright and TypeScript.

## 🎯 Why I built this project

I built this project to practice browser automation and test common shopping website features.

## ✅ What the tests check

- Login with valid and invalid details.
- Add products to the cart and remove them.
- Sort products by name and price.
- Complete checkout with one or more products.

The tests run in Chromium and Firefox.

## 🧰 Technologies

- Playwright
- TypeScript
- Node.js

## 🚀 Run the tests

Install the project packages and browser binaries:

```bash
npm install
npx playwright install
```

Create a `.env` file in the project folder:

```env
BASE_URL=https://www.saucedemo.com
SAUCE_USERNAME=your_username
SAUCE_PASSWORD=your_password
FIRST_NAME=Your
LAST_NAME=Name
POSTAL_CODE=12345
```

Create the folder used to save the login session:

```bash
mkdir auth
```

Run the tests:

```bash
npx playwright test
```

To open the HTML test report:

```bash
npx playwright show-report
```

## 📁 Main folders

- `tests/` — contains the automated tests.
- `pages/` — contains page objects and actions used by the tests.
- `playwright.config.ts` — configures the test projects, browsers, and settings.

## ✨ What I learned

This project helped me practice writing automated tests, organizing them with the Page Object Model, and checking important user flows.
