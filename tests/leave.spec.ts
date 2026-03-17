import { test, expect } from "../src/fixtures";
import { createLeaveDataSet } from "../src/factories/leave.factory";

// Factory generates unique dates and leave types every run
const leaveData = createLeaveDataSet(2);

test.describe("Leave — Factory Data Driven", () => {
  for (const data of leaveData) {
    test(data.scenario, async ({ authenticatedPage, leavePage }) => {
      await leavePage.navigate();
      console.log(
        `Testing scenario: ${data.scenario} — ${data.leaveType} from ${data.fromDate} to ${data.toDate}`,
      );

      await leavePage.assignLeave(
        data.employee,
        data.leaveType,
        data.fromDate,
        data.toDate,
      );

      const isToastVisible = await leavePage.isToastVisible();
      expect(isToastVisible).toBe(data.expectSuccess);
    });
  }
});
