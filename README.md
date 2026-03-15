# F3 — Data-Driven Testing Framework

Built on OrangeHRM demo site: https://opensource-demo.orangehrmlive.com

## Framework Architecture

```
src/
  data/
    login.data.json       ← static login test data (JSON)
    login.data.csv        ← static login test data (CSV)
    pim.data.json         ← static PIM search test data (JSON)
  factories/
    login.factory.ts      ← generates login data with Faker
    pim.factory.ts        ← generates PIM search data
    leave.factory.ts      ← generates unique leave data with Faker
  fixtures/
    base.fixture.ts       ← all fixtures (loginPage, pimPage, authenticatedPage)
    index.ts              ← re-exports test + expect
  helpers/
    csv.helper.ts         ← readCsv() utility for CSV files
  pages/
    auth/
      LoginPage.ts
      DashboardPage.ts
    pim/
      PimPage.ts
    leave/
      LeavePage.ts
    common/
      BasePage.ts
  types/
    index.ts              ← all TypeScript interfaces for test data
tests/
  login.spec.ts           ← login tests (JSON + CSV + Factory)
  pim.spec.ts             ← PIM tests (JSON + Factory)
  leave.spec.ts           ← leave tests (Factory)
```

## Three Data Source Approaches

### 1. JSON

```typescript
import loginDataRaw from "../src/data/login.data.json";
const loginData = loginDataRaw as LoginTestData[];
```

### 2. CSV

```typescript
import { readCsv } from "../src/helpers/csv.helper";
const loginData = readCsv<LoginTestData>("login.data.csv");
```

### 3. Factory (Faker)

```typescript
import { createLoginDataSet } from "../src/factories/login.factory";
const loginData = createLoginDataSet();
```

## Setup

```bash
npm install
npx playwright install chromium
```

## Run Tests

```bash
# All tests
npm test

# Specific spec
npm run test:login
npm run test:pim
npm run test:leave

# Headed mode
npm run test:headed

# View report
npm run report
```

## Key Concepts

| Concept           | File                         |
| ----------------- | ---------------------------- |
| Fixtures          | src/fixtures/base.fixture.ts |
| Interfaces        | src/types/index.ts           |
| CSV helper        | src/helpers/csv.helper.ts    |
| Faker factories   | src/factories/\*.factory.ts  |
| resolveJsonModule | tsconfig.json                |
