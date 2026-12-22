export const dashboardBriefFields = [
  { key: "decision", label: "Decision the dashboard should support", example: "Which overdue orders need a follow-up today?" },
  { key: "sources", label: "Source systems and anonymised sample", example: "Order export from our store and a public description of the delivery system." },
  { key: "measures", label: "Measures, statuses and reporting period", example: "Paid orders awaiting dispatch; exclude cancelled orders; use UAE time." },
  { key: "roles", label: "User roles and permitted actions", example: "Operations can update a dispatch status; finance can export totals; managers can view both." },
  { key: "refresh", label: "Refresh interval and failure behaviour", example: "Refresh every hour. Show the last successful sync and warn when a source is unavailable." },
  { key: "acceptance", label: "First-release acceptance check", example: "An anonymised test set reconciles with the source export and each role sees only its permitted records." }
] as const;

export type DashboardBrief = Record<(typeof dashboardBriefFields)[number]["key"], string>;

export function emptyDashboardBrief(): DashboardBrief {
  return { decision: "", sources: "", measures: "", roles: "", refresh: "", acceptance: "" };
}

export function formatDashboardBrief(values: DashboardBrief): string {
  return [
    "Dashboard project brief",
    "Prepared with Anas Tanveer's dashboard planning guide",
    "",
    ...dashboardBriefFields.flatMap(({ key, label }) => [label + ":", values[key].trim() || "To discuss", ""]),
    "Review before sharing. Use anonymised examples; do not include credentials, customer records or private access links.",
    "Next step: https://anastanveer.com/contact/#project-enquiry"
  ].join("\n");
}
