import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { dashboardSample, reconcileDashboard } from "../lib/dashboard-demo.ts";

const standard = { account: "A", month: "2026-12", timeZone: "Asia/Dubai" };
test("the published CSV and interactive sample describe the same six source records", () => {
  const csv = readFileSync(new URL("../public/resources/dashboard-acceptance-sample.csv", import.meta.url), "utf8").trim().split(/\r?\n/).slice(1);
  assert.equal(csv.length, 6);
  csv.forEach((line, index) => {
    const values = line.split(",");
    const record = dashboardSample[index];
    assert.deepEqual([String(record.row), record.account, record.order, record.status, String(record.value), record.completedAt], values.slice(0, 6));
  });
});
test("Dubai December excludes retries, unfinished orders, another account and local January", () => {
  const report = reconcileDashboard(standard);
  assert.equal(report.count, 1); assert.equal(report.value, 120); assert.equal(report.excluded, 5);
  assert.deepEqual(report.decisions.filter((r) => r.included).map((r) => r.order), ["ORD-101"]);
});
test("the UTC month includes the boundary record while Dubai January contains only that order", () => {
  assert.equal(reconcileDashboard({ ...standard, timeZone: "UTC" }).value, 190);
  const january = reconcileDashboard({ ...standard, month: "2027-01" });
  assert.equal(january.count, 1); assert.equal(january.value, 70);
  assert.equal(reconcileDashboard({ ...standard, month: "2027-01", timeZone: "UTC" }).value, 0);
});
test("account filters isolate the other account and empty periods have zero totals", () => {
  const other = reconcileDashboard({ ...standard, account: "B" });
  assert.equal(other.count, 1); assert.equal(other.value, 200);
  assert.equal(reconcileDashboard({ ...standard, account: "B", month: "2027-01" }).count, 0);
});
test("missing completion dates cannot silently enter a completed-order total", () => {
  const report = reconcileDashboard(standard, [{ row: 1, account: "A", order: "MISSING", status: "completed", value: 10, completedAt: "" }]);
  assert.equal(report.value, 0); assert.match(report.decisions[0].reason, /invalid/);
});
test("changing rules cannot mutate the source records or leave stale deduplication state", () => {
  const before = JSON.stringify(dashboardSample);
  reconcileDashboard({ ...standard, account: "B" });
  assert.equal(reconcileDashboard(standard).value, 120);
  assert.equal(JSON.stringify(dashboardSample), before);
});
