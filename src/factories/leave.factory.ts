import { faker } from "@faker-js/faker";
import { LeaveTestData } from "../types";

// Seed ensures stable test titles between Playwright's collection and execution phases
faker.seed(42);

// ── Date helper — formats to dd-mm-yyyy (OrangeHRM format) ────────────────────
function formatDate(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

// ── Generate future date pair (from + to) ─────────────────────────────────────
function generateDateRange(): { fromDate: string; toDate: string } {
  const from = faker.date.future({ years: 1 });
  const to = new Date(from);
  to.setDate(to.getDate() + faker.number.int({ min: 1, max: 3 }));
  return {
    fromDate: formatDate(from),
    toDate: formatDate(to),
  };
}

/**
 * Creates a single leave test data object with auto-generated dates.
 * Pass overrides to change specific fields only.
 */
export function createLeaveData(
  overrides?: Partial<LeaveTestData>,
): LeaveTestData {
  const { fromDate, toDate } = generateDateRange();

  return {
    scenario: faker.lorem.words(3),
    employee: "John", // partial name for OrangeHRM search
    leaveType: faker.helpers.arrayElement([
      "Annual Leave",
      "Casual Leave",
      "Medical Leave",
    ]),
    fromDate,
    toDate,
    expectSuccess: true,
    ...overrides,
  };
}

/**
 * Creates N unique leave test data objects.
 * Every run generates different dates and leave types.
 */
export function createLeaveDataSet(count: number = 3): LeaveTestData[] {
  return Array.from({ length: count }, () => createLeaveData());
}
