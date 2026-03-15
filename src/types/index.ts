// ── Login Test Data ───────────────────────────────────────────────────────────
export interface LoginTestData {
  scenario: string;
  username: string;
  password: string;
  expectSuccess: boolean;
  errorMessage?: string; // optional — only for failure cases
}

// ── PIM Search Test Data ──────────────────────────────────────────────────────
export interface PimSearchData {
  scenario: string;
  employeeId: string;
  expectResults: boolean;
  expectedCount?: number; // optional — only when checking exact count
}

// ── Leave Test Data ───────────────────────────────────────────────────────────
export interface LeaveTestData {
  scenario: string;
  employee: string;
  leaveType: string;
  fromDate: string; // format: dd-mm-yyyy
  toDate: string; // format: dd-mm-yyyy
  expectSuccess: boolean;
  errorMessage?: string; // optional — only for failure cases
}

// ── Dashboard Test Data ───────────────────────────────────────────────────────
export interface DashboardTestData {
  scenario: string;
  expectedUrl: string;
  widgetVisible: boolean;
}
