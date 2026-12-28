# Vertical UI Automation Framework

A Playwright + TypeScript UI automation framework following the Page Object Model (POM) design pattern.

## Tech Stack

- Playwright
- TypeScript
- Node.js

## Framework Structure

```
tests/       test specs (tests/smoke = smoke suite)
pages/       page objects (LoginPage, DashboardPage)
fixtures/    custom Playwright fixtures that create the page objects
utils/       helpers and logger
test-data/   test users (users.json)
```

## Installation

Clone repository

```bash
git clone https://github.com/SiennaMillerOfficial/vertical-ui-automation.git
```

Install dependencies

```bash
npm install
```

Install browsers

```bash
npx playwright install
```

Run tests

```bash
npm test
```

Run smoke tests

```bash
npm run test:smoke
```

Generate HTML report

```bash
npm run report
```

Check TypeScript types

```bash
npm run typecheck
```

## Design Pattern

- Page Object Model (POM)
- Reusable Fixtures
- Data Driven Testing
- Utility Helpers
- HTML Reporting

