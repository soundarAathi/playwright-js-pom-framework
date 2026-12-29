# Playwright JavaScript POM Framework

A maintainable end-to-end automation sample using **Playwright Test**, **JavaScript** and **Page Object Model (POM)**. The demo target is [SauceDemo](https://www.saucedemo.com/).

## Features

- Reusable BasePage, LoginPage, InventoryPage and CartPage objects.
- Custom fixtures for page-object injection.
- Positive and negative login tests, locked-out user validation and cart tests.
- Chromium, Firefox and WebKit browser projects.
- Environment-based URL and credentials.
- HTML and JUnit reports, traces, screenshots and videos on failure.
- GitHub Actions CI on pushes, pull requests and manual dispatch.
- Smoke and regression tags.

## Structure

```text
├── .github/workflows/playwright.yml
├── fixtures/test-fixtures.js
├── pages/
│   ├── BasePage.js
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   └── CartPage.js
├── tests/
│   ├── login.spec.js
│   └── cart.spec.js
├── utils/test-data.js
├── .env.example
├── .gitignore
├── package.json
└── playwright.config.js
```

## Prerequisites
Node.js 20+ and npm.

## Install
```bash
git clone https://github.com/soundarAathi/playwright-js-pom-framework.git
cd playwright-js-pom-framework
npm install
npx playwright install
```

Copy `.env.example` to `.env` to customize settings. Do not commit `.env` or real secrets. Default credentials are public SauceDemo practice credentials.

## Run tests
```bash
npm test
npm run test:chromium
npm run test:firefox
npm run test:webkit
npx playwright test --grep @smoke
npx playwright test --grep @regression
npx playwright test tests/login.spec.js --project=chromium
npx playwright test --headed
npx playwright test --debug
npx playwright test --ui
npx playwright show-report
```

## Configuration
- `BASE_URL`: target application URL.
- `APP_USERNAME`: valid test username.
- `APP_PASSWORD`: valid test password.

Use GitHub Actions secrets for private test accounts and never hard-code credentials in source control.

## Framework guidelines
1. Put locators and page actions in page classes.
2. Use fixtures to inject shared page objects into tests.
3. Keep test data separate from test logic.
4. Prefer role, label and test-id locators over brittle XPath.
5. Avoid fixed sleeps; use Playwright auto-waiting and web-first assertions.
6. Keep each test independent and use isolated browser contexts.

## CI and debugging
The GitHub Actions workflow installs Node dependencies and Playwright browsers, runs tests and uploads `playwright-report/` and `test-results/` even when tests fail. Failed tests retain trace, screenshot and video artifacts for diagnosis.

This is a sample UI test framework for a demo application, not a production integration with banking or customer systems.
