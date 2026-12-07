---
title: "How to build a customer retention cohort in SQL"
description: "A practical SQL pattern for monthly customer cohorts: first purchase month, months since first purchase and the share of customers who come back."
answer: "Find each customer's first purchase month, then for every later purchase calculate the number of months since that first month. Count distinct customers per first month and month offset, and divide by the size of month 0. The result is a retention grid you can chart as a heatmap."
pubDatetime: 2026-12-07T00:00:00Z
tags: ["sql", "cohort-analysis", "retention"]
---

A single "repeat customer rate" hides the most useful question in a small online business: *are the customers we win now coming back as often as the ones we won last year?* A cohort table answers it. Each row is a group of customers who made their first purchase in the same month; each column is the number of months since then; each cell is the share of that group who bought again in that month.

This guide builds that table in plain SQL. The examples use SQLite syntax, which is what the [customer retention cohort case study](/case-studies/customer-retention-cohort) on this site uses; notes for PostgreSQL and SQL Server follow each step.

## What the input needs to look like

One row per order (or per order line) with at least:

| column | example |
|---|---|
| `customer_id` | `13085` |
| `order_date` | `2010-12-01` |
| `order_id` | `489434` |

Before anything else, decide three things:

1. **Who counts as a customer.** Rows without a customer ID cannot join a cohort. Count them separately so you know how much revenue sits outside the analysis.
2. **What counts as a purchase.** Exclude cancellations and refunds, or a customer who returned an item looks "active" in the month of the refund.
3. **The period.** A month is the usual unit for retail. Use weeks for apps and subscriptions with fast cycles.

## Step 1: clean purchases

```sql
WITH purchases AS (
  SELECT DISTINCT
    customer_id,
    date(order_date, 'start of month') AS order_month
  FROM orders
  WHERE customer_id IS NOT NULL
    AND quantity > 0
    AND order_id NOT LIKE 'C%'   -- cancellations in this dataset start with C
)
```

`DISTINCT` on customer and month means a customer who orders five times in one month counts once in that month, which is what a retention grid needs.

PostgreSQL: `date_trunc('month', order_date)::date`. SQL Server: `DATEFROMPARTS(YEAR(order_date), MONTH(order_date), 1)`.

## Step 2: first purchase month per customer

```sql
, first_month AS (
  SELECT customer_id, MIN(order_month) AS cohort_month
  FROM purchases
  GROUP BY customer_id
)
```

One important caveat: if your data starts in the middle of a customer's history, their "first month" is just the first month you can see. Drop the earliest one or two cohorts, or mark them as incomplete.

## Step 3: months since the first purchase

```sql
, activity AS (
  SELECT
    f.cohort_month,
    p.customer_id,
    (CAST(strftime('%Y', p.order_month) AS INTEGER) - CAST(strftime('%Y', f.cohort_month) AS INTEGER)) * 12
    + (CAST(strftime('%m', p.order_month) AS INTEGER) - CAST(strftime('%m', f.cohort_month) AS INTEGER))
      AS month_offset
  FROM purchases p
  JOIN first_month f USING (customer_id)
)
```

Calculating the offset from year and month numbers avoids the day-count errors you get from dividing date differences by 30.

PostgreSQL: `(EXTRACT(YEAR FROM age(p.order_month, f.cohort_month)) * 12 + EXTRACT(MONTH FROM age(p.order_month, f.cohort_month)))::int`. SQL Server: `DATEDIFF(month, f.cohort_month, p.order_month)`.

## Step 4: count customers per cell

```sql
, counts AS (
  SELECT cohort_month, month_offset, COUNT(DISTINCT customer_id) AS customers
  FROM activity
  GROUP BY cohort_month, month_offset
)
```

Month 0 is the cohort size: everybody in the cohort bought in month 0 by definition.

## Step 5: turn counts into retention rates

```sql
SELECT
  c.cohort_month,
  c.month_offset,
  c.customers,
  s.customers AS cohort_size,
  ROUND(100.0 * c.customers / s.customers, 1) AS retention_pct
FROM counts c
JOIN counts s
  ON s.cohort_month = c.cohort_month
 AND s.month_offset = 0
ORDER BY c.cohort_month, c.month_offset;
```

Multiplying by `100.0` (not `100`) forces decimal division; with integers, SQLite and SQL Server would return 0 for every cell below 100%.

This "long" result (one row per cell) is the best shape for charts: a heatmap with cohort month on one axis, month offset on the other and retention as colour. If someone wants the familiar triangle in Excel, put the long result in a PivotTable with cohort month as rows, month offset as columns and `retention_pct` as values.

## Reading the grid without fooling yourself

**Young cohorts have fewer columns.** A cohort that started two months ago can only have months 0 to 2. Do not compare its average with older cohorts' averages across all months; compare the same column (for example month 3) across cohorts.

**Small cohorts are noisy.** A cohort of 40 customers moving from 10% to 15% is two people. Show `cohort_size` next to the grid, or hide cohorts below a minimum size.

**Seasonality looks like retention.** A December cohort full of gift buyers often returns less than a March cohort. Compare like with like (December with last December) before calling it a trend.

**The last month is often incomplete.** If your data ends on the 9th, the final month column understates activity. Cut the data at the end of the last full month.

## Useful variations

- **Revenue retention:** replace `COUNT(DISTINCT customer_id)` with `SUM(amount)` and divide by month-0 revenue. It shows whether returning customers spend more or less.
- **Rolling retention:** count a customer as retained in month *n* if they bought in month *n* **or later**. It answers "have they come back at all by now?" and is smoother for low-frequency products.
- **Segmented cohorts:** add the acquisition channel, first product category or country to `first_month` and to the `GROUP BY`. This is where the actionable findings usually are.

## From query to decision

A cohort grid is only useful if it changes something. Typical questions it settles for small online shops:

- Did the discount campaign bring customers who come back, or one-off bargain hunters? Compare month-1 and month-3 retention of the campaign month with neighbouring months.
- Is the second purchase the real hurdle? If month 1 is low but customers who make it to month 2 keep buying, a post-purchase email in the first weeks is worth testing.
- Are newer cohorts weaker? If month-3 retention falls cohort after cohort, look at what changed in product, delivery or pricing at that time.

The [customer retention cohort case study](/case-studies/customer-retention-cohort) applies this exact pattern to a public online retail dataset, with the code on GitHub and an interactive heatmap.
