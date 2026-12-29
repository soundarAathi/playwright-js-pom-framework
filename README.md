# Playwright JavaScript POM Framework

A JavaScript end-to-end automation starter using Playwright Test and Page Object Model.

## Stack
- Node.js LTS
- Playwright Test
- JavaScript
- Page Object Model
- HTML reporting

## Setup
```bash
npm install
npx playwright install
```

## Run
```bash
npx playwright test
npx playwright test --project=chromium
npx playwright show-report
```

Organize page classes under `pages/`, tests under `tests/`, and shared setup in fixtures. Store secrets in environment variables, never in Git.