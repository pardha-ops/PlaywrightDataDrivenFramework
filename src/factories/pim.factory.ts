import { PimSearchData } from "../types";

/**
 * Creates a single PIM search test data object.
 */
export function createPimSearchData(
  overrides?: Partial<PimSearchData>,
): PimSearchData {
  return {
    scenario: "valid employee search",
    employeeId: "0001",
    expectResults: true,
    ...overrides,
  };
}

/**
 * Creates standard PIM search dataset —
 * valid ID, invalid ID, and empty ID scenarios.
 */
export function createPimSearchDataSet(): PimSearchData[] {
  return [
    createPimSearchData({
      scenario: "valid employee ID",
      employeeId: "0001",
      expectResults: true,
    }),
    createPimSearchData({
      scenario: "invalid employee ID",
      employeeId: "9999",
      expectResults: false,
    }),
    createPimSearchData({
      scenario: "empty employee ID",
      employeeId: "",
      expectResults: true,
    }),
  ];
}
