import { test, expect } from "../src/fixtures";
import { LoginTestData } from "../src/types";
import { createLoginDataSet } from "../src/factories/login.factory";
import { readCsv } from "../src/helpers/csv.helper";
import loginDataRaw from "../src/data/login.data.json";

// ── Approach 1: JSON Data ─────────────────────────────────────────────────────
const loginDataJson = loginDataRaw as LoginTestData[];

test.describe("Login — JSON Data Driven", () => {
  for (const data of loginDataJson) {
    test(data.scenario, async ({ loginPage, page }) => {
      await loginPage.navigate();
      await loginPage.login(data.username, data.password);

      if (data.expectSuccess) {
        await expect(page).toHaveURL(/dashboard/);
      } else {
        const error = await loginPage.getErrorMessage();
        expect(error).toContain(data.errorMessage ?? "Invalid credentials");
      }
    });
  }
});

// ── Approach 2: CSV Data ──────────────────────────────────────────────────────
const loginDataCsv = readCsv<LoginTestData>("login.data.csv");

test.describe("Login — CSV Data Driven", () => {
  for (const data of loginDataCsv) {
    test(data.scenario, async ({ loginPage, page }) => {
      await loginPage.navigate();
      await loginPage.login(data.username, data.password);

      if (data.expectSuccess) {
        await expect(page).toHaveURL(/dashboard/);
      } else {
        const error = await loginPage.getErrorMessage();
        expect(error).toContain(data.errorMessage ?? "Invalid credentials");
      }
    });
  }
});

// ── Approach 3: Factory Data ──────────────────────────────────────────────────
const loginDataFactory = createLoginDataSet();

test.describe("Login — Factory Data Driven", () => {
  for (const data of loginDataFactory) {
    test(data.scenario, async ({ loginPage, page }) => {
      await loginPage.navigate();
      await loginPage.login(data.username, data.password);

      if (data.expectSuccess) {
        await expect(page).toHaveURL(/dashboard/);
      } else {
        const error = await loginPage.getErrorMessage();
        expect(error).toContain(data.errorMessage ?? "Invalid credentials");
      }
    });
  }
});
