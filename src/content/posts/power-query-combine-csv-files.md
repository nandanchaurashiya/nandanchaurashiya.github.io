---
title: "How to combine weekly CSV exports in Excel with Power Query (and stop copy-pasting)"
description: "A step-by-step way to merge every CSV in a folder into one refreshable Excel table, with the checks that stop double counting and broken refreshes."
answer: "Put every export in one folder, then use Data > Get Data > From File > From Folder and choose Combine & Transform. Do the cleaning in the Transform Sample File query so every file gets the same steps. Each week, drop the new CSV in the folder and press Refresh All."
pubDatetime: 2026-12-07T00:00:00Z
tags: ["excel", "power-query", "csv"]
---

Many small businesses still build their weekly sales report the same way: download a CSV from the shop, the payment provider or the CRM, open last week's workbook, paste the new rows under the old ones and hope nothing shifted. It works until somebody pastes the same week twice, a column moves, or the person who knows the routine goes on holiday.

Power Query, which is built into Excel for Windows (Data tab > Get & Transform), replaces that routine with a recorded set of steps. You set it up once. After that, the report updates when you press **Refresh All**.

## Before you start: decide what one row means

Open two consecutive exports side by side and write one sentence: *"One row is one ..."*. Is it one order, one order line, one payment, one refund? This matters later. If an order with three products appears on three lines, removing duplicates by order ID will silently delete real sales.

While you have both files open, also note:

- the column that holds the date, and its format (`07/12/2026` can be July or December);
- the currency and whether amounts include tax;
- how refunds and cancellations appear (negative amounts, a status column or a separate file).

## Step 1: one folder, one kind of file

Create a folder such as `Sales exports` and keep only exports of the same type in it. Do not mix order exports with refund exports. Give the files names that sort by date, for example `orders_2026-12-01.csv`.

## Step 2: connect to the folder

In a new workbook:

1. **Data > Get Data > From File > From Folder**.
2. Pick the folder and click **Open**.
3. In the preview window choose **Combine > Combine & Transform Data**.
4. Pick the first file as the sample and check that the delimiter and file origin (encoding) are right. If accented names look broken, change the file origin to UTF-8 (65001).

Power Query now creates a small group of helper queries: a parameter for the sample file, a **Transform Sample File** query and a function that applies those same steps to every file. Your main query appends the results and adds a `Source.Name` column with the file name.

## Step 3: clean inside "Transform Sample File"

This is the step most guides skip. Any cleaning you do in **Transform Sample File** runs on each file *before* the files are stacked. Typical steps there:

- **Use First Row as Headers** if it was not applied.
- Remove the totals or notes rows some systems add at the bottom.
- Rename columns to stable names.

Steps that need all files together, such as removing duplicates across weeks, belong in the final combined query.

## Step 4: set data types on purpose

Power Query guesses types, and it guesses from the first rows only. Set them yourself in the final query:

- Dates: right-click the column > **Change Type > Using Locale** and pick the locale of the export (for example English (United Kingdom) for day/month/year). This avoids 7 December turning into 12 July.
- Amounts: Decimal Number (or Fixed Decimal Number for money).
- IDs such as order numbers and postcodes: Text, so leading zeros survive.

A step like this is what Power Query records in M:

```
= Table.TransformColumnTypes(
    #"Promoted Headers",
    {{"Order Date", type date}, {"Amount", Currency.Type}, {"Order ID", type text}},
    "en-GB")
```

## Step 5: protect against a renamed or missing column

If the shop renames `Amount` to `Total`, a hard-coded type step fails and the whole refresh stops. Two cheap protections:

- Rename columns early with **Table.RenameColumns** and the `MissingField.Ignore` option, so an absent column does not stop the refresh.
- Keep the column list you rely on in one place (a step called `Keep Columns` using **Choose Columns**) so a change shows up as an obvious error in one step, not in a broken chart three sheets away.

```
= Table.RenameColumns(Source,
    {{"Total", "Amount"}, {"Order date", "Order Date"}},
    MissingField.Ignore)
```

## Step 6: remove duplicates the right way

Weekly exports often overlap: a file downloaded on Monday may contain Sunday orders that also appear in next week's file. Decide what makes a row unique (often order ID **plus** line number or product SKU) and remove duplicates on that combination, not on the order ID alone. Select the key columns, then **Home > Remove Rows > Remove Duplicates**.

If the export has no line identifier, keep `Source.Name` and check overlaps by date range instead: each file should cover dates that do not overlap with the previous one.

## Step 7: load to a table, then build the report on top

Use **Close & Load To... > Table** (or **Only Create Connection** plus the Data Model if you will use PivotTables over large data). Build PivotTables and charts on the loaded table. Do not type formulas into the loaded table's rows; a refresh can overwrite them. Put calculated columns in Power Query or in the PivotTable instead.

## Step 8: give every refresh a control total

This is what makes the report trustworthy. Pick one closed week and record two numbers from the source system: the row count and the sales total. After each refresh, compare them with a PivotTable filtered to the same dates. If they differ, look for:

- a file pasted into the folder twice (the same week with two names);
- refunds counted as sales;
- dates parsed in the wrong locale.

## Step 9: test with the next file before you trust it

Drop the next export into the folder and press **Data > Refresh All**. Check that:

- new products and customers appear;
- the previous week is counted only once;
- dates still sort in calendar order;
- the control total for the closed week has not moved.

Then write a five-line note for whoever runs it next: where the folder is, what to download, where to save it, which button to press and which number to compare.

## Common errors and what they mean

| Message | Usual cause | Fix |
|---|---|---|
| `The column 'X' of the table wasn't found` | The export renamed or dropped a column | Rename with `MissingField.Ignore`, or update the step |
| `DataFormat.Error: We couldn't convert to Number` | Text such as `N/A` or a currency symbol in an amount column | Replace values or remove the symbol before changing type |
| Dates appear as text or wrong month | Locale mismatch | **Change Type > Using Locale** |
| Totals doubled after refresh | Same file saved twice in the folder | Remove the copy; add a `Source.Name` check |

## When this is not enough

Power Query in Excel is excellent up to a few hundred thousand rows per refresh and a handful of sources. If several people need the same numbers, the data comes from an API, or the refresh takes minutes, the same steps can move to Power BI dataflows or a small SQL database. The logic you wrote here carries over almost unchanged.

You can see a full worked example of this kind of cleanup, including a reconciliation to every source penny, in the [Excel sales rescue case study](/case-studies/excel-sales-rescue).
