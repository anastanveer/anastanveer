import assert from "node:assert/strict";
import { dashboardBriefFields, emptyDashboardBrief, formatDashboardBrief } from "../lib/dashboard-brief.ts";

const blank = emptyDashboardBrief();
assert.equal(Object.keys(blank).length, 6);
assert.equal((formatDashboardBrief(blank).match(/To discuss/g) || []).length, 6);
const original = { ...blank };
const populated = { ...blank, decision: "  Reconcile overdue orders  ", sources: "Synthetic export\nSecond source", roles: "<script>alert('example')</script>" };
const text = formatDashboardBrief(populated);
assert.ok(text.includes("Decision the dashboard should support:\nReconcile overdue orders\n"));
assert.ok(text.includes("Synthetic export\nSecond source"));
assert.ok(text.includes("<script>alert('example')</script>")); // Plain text: never parsed as HTML.
assert.equal((text.match(/To discuss/g) || []).length, 3);
assert.ok(text.endsWith("https://anastanveer.com/contact/#project-enquiry"));
assert.deepEqual(blank, original);
for (const { label } of dashboardBriefFields) assert.equal(text.split(label + ":").length, 2);
console.log("Dashboard brief: blank/partial values, field coverage, whitespace, multiline text and immutability passed.");
