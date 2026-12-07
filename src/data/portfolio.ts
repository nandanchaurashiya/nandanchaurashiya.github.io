export const name = "Nandan Chaurashiya";
export const navigation = [
  ["Services", "/services"], ["Case Studies", "/case-studies"], ["Blog", "/blog"],
  ["About", "/about"], ["Contact", "/contact"],
];

export const services = [
  {
    id: "spreadsheet-rescue", title: "Spreadsheet Rescue & Automation", timing: "24–72 hours",
    summary: "Replace broken formulas and weekly copy-pasting with a workbook you can refresh.",
    deliverables: ["An audit of the formulas and inputs behind one recurring report", "An unlocked Excel workbook with Power Query cleanup and a pivot dashboard", "Refresh instructions and a walkthrough using your export"],
  },
  {
    id: "dashboard-sprint", title: "Power BI & Tableau Dashboard Sprint", timing: "5–10 business days",
    summary: "See why revenue dipped or which product line is quietly eroding profit.",
    deliverables: ["A data model built from your agreed sales, CRM, or accounting exports", "An executive dashboard with filters and a diagnostic view", "Editable source files and plain-English KPI definitions"],
  },
  {
    id: "cleaning-pipeline", title: "SQL & Python Data Cleaning", timing: "3–7 business days",
    summary: "Bring inconsistent dates, duplicate rows, and mismatched currencies into one repeatable cleaning process.",
    deliverables: ["Documented SQL queries and Python scripts for the agreed sources", "A clean dataset and an exception log for records that need review", "Validation checks and instructions for the next batch"],
  },
  {
    id: "monthly-reporting", title: "Monthly Reporting & Analytics Retainer", timing: "Ongoing · weekly or monthly delivery",
    summary: "Keep reports current with a predictable schedule for checks, updates, and analysis.",
    deliverables: ["Scheduled data quality checks and dashboard refreshes", "New KPI views within the agreed monthly scope", "An async video summary of changes and decisions to review"],
  },
];

export { benchmarks as studies } from "./benchmarks";

export const faq = [
  ["Can we work across time zones?", "I work from India on IST. We can arrange overlap with UK and EU mornings, US Eastern mornings, or Australian afternoons. Recorded walkthroughs keep reviews moving between calls."],
  ["Can you work under an NDA?", "Yes. We can agree on an NDA before exchanging business data. An anonymized sample is enough for the mini-audit."],
  ["Who owns the finished files?", "You receive unlocked workbooks, dashboard source files, and any project scripts, with the instructions needed to maintain them."],
  ["Can we start with a small task?", "Yes. Pick one workbook, one export, or one reporting question. The mini-audit helps define a fixed scope before you commit."],
  ["Which software will my team need?", "We confirm your Excel version, dashboard viewers, and sharing requirements during scoping. Any licensing needs are identified before the build."],
  ["What happens if the first version needs changes?", "You see a midpoint preview. Fixed-scope builds include two revision rounds against the agreed brief."],
];
