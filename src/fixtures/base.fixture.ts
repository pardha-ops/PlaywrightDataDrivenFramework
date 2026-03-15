import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/auth/LoginPage";
import { DashBoardPage } from "../pages/auth/DashboardPage";
import { PimPage } from "../pages/pim/PimPage";
import { LeavePage } from "../pages/leave/LeavePage";

// ── Fixture Types ─────────────────────────────────────────────────────────────
type PageFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashBoardPage;
  pimPage: PimPage;
  leavePage: LeavePage;
};

type AuthFixtures = {
  authenticatedPage: void;
};

type AllFixtures = PageFixtures & AuthFixtures;

// ── Fixture Implementations ───────────────────────────────────────────────────
export const test = base.extend<AllFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashBoardPage(page));
  },

  pimPage: async ({ page }, use) => {
    await use(new PimPage(page));
  },

  leavePage: async ({ page }, use) => {
    await use(new LeavePage(page));
  },

  // Auth fixture — logs in before test, logs out after
  authenticatedPage: async ({ page, loginPage }, use) => {
    await loginPage.navigate();
    await loginPage.loginAsAdmin();
    await use();
    await loginPage.logout();
  },
});
