import { test, expect } from "../src/fixtures";
import { PimSearchData } from "../src/types";
import { createPimSearchDataSet } from "../src/factories/pim.factory";
import pimDataRaw from "../src/data/pim.data.json";

// ── Approach 1: JSON Data ─────────────────────────────────────────────────────
const pimDataJson = pimDataRaw as PimSearchData[];

test.describe("PIM Search — JSON Data Driven", () => {
  for (const data of pimDataJson) {
    test(`search by employee ID — ${data.scenario}`, async ({
      authenticatedPage,
      pimPage,
    }) => {
      await pimPage.navigate();
      await pimPage.searchByEmployeeId(data.employeeId);
      const count = await pimPage.getRecordsFoundCount();

      if (data.expectResults) {
        expect(count).toBeGreaterThan(0);
      } else {
        expect(count).toBe(0);
      }
    });
  }
});

// ── Approach 2: Factory Data ──────────────────────────────────────────────────
const pimDataFactory = createPimSearchDataSet();

test.describe("PIM Search — Factory Data Driven", () => {
  for (const data of pimDataFactory) {
    test(`search by employee ID — ${data.scenario}`, async ({
      authenticatedPage,
      pimPage,
    }) => {
      await pimPage.navigate();
      await pimPage.searchByEmployeeId(data.employeeId);
      const count = await pimPage.getRecordsFoundCount();

      if (data.expectResults) {
        expect(count).toBeGreaterThan(0);
      } else {
        expect(count).toBe(0);
      }
    });
  }
});
