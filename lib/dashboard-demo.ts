export type DashboardSampleRow = {
  row: number;
  account: "A" | "B";
  order: string;
  status: "completed" | "cancelled" | "pending";
  value: number;
  completedAt: string;
};

export const dashboardSample: readonly DashboardSampleRow[] = [
  { row: 1, account: "A", order: "ORD-101", status: "completed", value: 120, completedAt: "2026-12-10T10:00:00+04:00" },
  { row: 2, account: "A", order: "ORD-101", status: "completed", value: 120, completedAt: "2026-12-10T10:00:00+04:00" },
  { row: 3, account: "A", order: "ORD-102", status: "cancelled", value: 80, completedAt: "" },
  { row: 4, account: "A", order: "ORD-103", status: "pending", value: 45, completedAt: "" },
  { row: 5, account: "B", order: "ORD-201", status: "completed", value: 200, completedAt: "2026-12-12T10:00:00+04:00" },
  { row: 6, account: "A", order: "ORD-104", status: "completed", value: 70, completedAt: "2026-12-31T20:10:00Z" }
];

export type DashboardReportOptions = {
  account: "A" | "B";
  month: "2026-12" | "2027-01";
  timeZone: "Asia/Dubai" | "UTC";
};

export function reconcileDashboard(options: DashboardReportOptions, rows = dashboardSample) {
  const seen = new Set<string>();
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: options.timeZone, year: "numeric", month: "2-digit"
  });
  const decisions = rows.map((record) => {
    let reason: string;
    let included = false;
    if (record.account !== options.account) reason = "Another account";
    else if (record.status !== "completed") reason = "Order is " + record.status;
    else if (seen.has(record.account + ":" + record.order)) reason = "Repeated source identity";
    else {
      seen.add(record.account + ":" + record.order);
      const date = new Date(record.completedAt);
      if (Number.isNaN(date.getTime())) reason = "Missing or invalid completion time";
      else {
        const parts = formatter.formatToParts(date);
        const month = parts.find((part) => part.type === "year")!.value + "-" + parts.find((part) => part.type === "month")!.value;
        included = month === options.month;
        reason = included ? "Unique completed order in this period" : "Outside this reporting month";
      }
    }
    return { ...record, included, reason };
  });
  const included = decisions.filter((record) => record.included);
  return {
    decisions,
    count: included.length,
    value: included.reduce((sum, record) => sum + Math.round(record.value * 100), 0) / 100,
    excluded: decisions.length - included.length
  };
}
