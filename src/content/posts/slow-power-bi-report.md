---
title: "Why is my Power BI report slow? A step-by-step diagnosis"
description: "Find out whether a slow Power BI report is caused by visuals, DAX measures, the data model or the source, using Performance Analyzer and a few model checks."
answer: "Open View > Performance Analyzer, start recording and refresh the visuals. If DAX query time dominates, fix the measure or the model; if visual display time dominates, cut visuals per page. Large models usually shrink most by removing unused columns, lowering cardinality and using a star schema."
pubDatetime: 2026-12-07T00:00:00Z
tags: ["power-bi", "dax", "performance"]
---

"The dashboard takes forever to load" is one of the most common complaints about Power BI reports in small companies. The good news: you rarely need to guess. Power BI Desktop tells you where the time goes, and most fixes fall into four buckets: **visuals, measures, the model and the data source**.

## Step 1: measure before you change anything

In Power BI Desktop, go to **View > Performance Analyzer**, click **Start recording**, then **Refresh visuals**. Each visual gets a line with three timings:

- **DAX query**: time the engine spent answering the visual's query.
- **Visual display**: time the visual took to draw.
- **Other**: time the visual waited, for example for other visuals or background work.

Sort by total duration and note the three slowest visuals. Write the numbers down. Every change you make next should be checked against them.

Tip: switch to a blank page, start recording, then switch to the slow page. That shows a real first load instead of a warm cache.

## Step 2: if "Visual display" or "Other" dominates

The page is doing too much at once. Each visual sends its own query, and they compete.

- **Cut the number of visuals per page.** Ten cards showing ten numbers can often be one table or one multi-row card.
- **Avoid tables with tens of thousands of rows** on a summary page. Show the top 20 and put detail on a drill-through page.
- **Check custom visuals.** Some third-party visuals are much slower than built-in ones; test with a built-in equivalent.
- **Limit slicers with many values.** A slicer listing every customer is a query on its own.

## Step 3: if "DAX query" dominates

Copy the query from Performance Analyzer (**Copy query**) and run it in **DAX query view** in Desktop, or in the free DAX Studio tool, which also shows how much time is spent in the storage engine versus the formula engine.

Patterns that commonly slow measures down:

**Filtering a whole table instead of a column.**

```
-- slower: iterates the whole Sales table
Big Orders = CALCULATE([Revenue], FILTER(Sales, Sales[Amount] > 1000))

-- usually faster: filters one column
Big Orders = CALCULATE([Revenue], KEEPFILTERS(Sales[Amount] > 1000))
```

**Repeating the same expression.** Store it in a variable so it is evaluated once:

```
Margin % =
VAR Rev = [Revenue]
VAR Cost = [Cost]
RETURN DIVIDE(Rev - Cost, Rev)
```

**Row-by-row iterators over large tables** (`SUMX`, `FILTER`, `ADDCOLUMNS`) with a measure inside. If you can, pre-calculate the per-row value as a column in Power Query or in the source, then use a plain `SUM`.

**Using `IFERROR` or `ISERROR` in measures.** `DIVIDE` handles division by zero without the extra cost.

## Step 4: check the model, even if the measure looks fine

Most "slow DAX" is really a model problem. Open **Model view** and check:

**Star schema.** One fact table (sales lines, transactions) in the middle, surrounded by dimension tables (date, product, customer, store), joined one-to-many. Flat "everything in one table" models and chains of tables joined to each other make every query work harder.

**A proper date table.** Create or import a date table, mark it with **Mark as date table**, and turn off **Auto date/time** in Options > Current file > Data load. Auto date/time creates a hidden date table for every date column, which inflates the model.

**Bidirectional relationships.** Use single-direction filters by default. Both-direction relationships can create ambiguous filter paths and extra work.

**Unused and high-cardinality columns.** In import mode, size mostly depends on how many *distinct* values each column has. The usual offenders:

- transaction IDs and GUIDs you never put on a visual;
- date-time columns stored to the second when you only report by day (split into a date column and, if needed, an hour column);
- free-text comments;
- decimal numbers with many digits that could be rounded.

Removing a column you do not use is the single cheapest optimisation. Do it in Power Query so it is never loaded.

**Calculated columns.** A calculated column in DAX is computed after load and compressed less well than a column created in Power Query or in the source. Move them upstream when you can.

## Step 5: if refresh, not viewing, is the slow part

A report that opens quickly but takes ages to refresh has a different set of causes:

- **Query folding broken.** In Power Query, right-click the last step: if **View Native Query** is greyed out on a database source, later steps run on your machine instead of the database. Move filtering and column removal to the start, before steps that break folding (such as adding an index column or merging with a local file).
- **Loading history every time.** For large fact tables, configure **incremental refresh** so only recent periods reload.
- **Many small files from SharePoint or a folder.** Each file is a separate request; combining files at the source or switching to a database helps.

## Step 6: DirectQuery is a different game

With DirectQuery, every visual interaction sends queries to the source database. If the source is slow, the report is slow. Typical fixes: add indexes or summary tables in the database, reduce visuals per page, or switch the large, slow-changing tables to import mode (a composite model).

## A short checklist to keep

1. Performance Analyzer recorded, slowest three visuals noted.
2. Fewer than about a dozen visuals on the landing page.
3. Measures use variables, column filters and `DIVIDE`.
4. Star schema with a marked date table; Auto date/time off.
5. Unused columns removed in Power Query; date-times split.
6. Folding checked on database sources; incremental refresh for big facts.

## Know when to stop

Optimisation has diminishing returns. Once the slowest visual answers in about a second on realistic filters, the next gain usually comes from report design (fewer, clearer pages), not from shaving more milliseconds off DAX.

If your numbers are being prepared in Excel first, the [Power Query folder guide](/blog/power-query-combine-csv-files) shows how to make that step repeatable before it reaches Power BI.
