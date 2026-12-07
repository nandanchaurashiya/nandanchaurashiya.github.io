export const benchmarks = [
  {
    "id": "margin",
    "slug": "retail-margin",
    "title": "Which category and vendor combinations earn the lowest gross margin per bottle?",
    "source": "Iowa Data Hub · Iowa Liquor Sales, 2025",
    "tools": "SQLite · Python",
    "problem": "Which products and vendors leave the smallest share of the state’s bottle selling price after bottle cost, and how do the biggest sellers compare?",
    "process": "Verify the overlapping CSV records against the publisher’s row count. For lines with both bottle prices, positive volume and positive retail, sum extended cost and retail by category and vendor. Rank the groups by sales dollars on those same lines.",
    "chartTitle": "Gross margin in the ten groups with the most covered sales",
    "note": "Cost coverage is the share of canonical invoice lines with both bottle cost and retail present. The covered date range runs from the first to the last such line. Missing prices limit the period represented by the margin figures. Source: State of Iowa, Iowa Data Hub, CC BY 4.0.",
    "excerpt": "100.0 * (SUM(retail) - SUM(cost)) / SUM(retail) AS margin",
    "url": "https://data.iowa.gov/catalog/dataset/1262"
  },
  {
    "id": "profit",
    "slug": "excel-sales-rescue",
    "title": "Can a cleaned sales workbook reconcile to every source penny?",
    "source": "UCI Online Retail",
    "tools": "Excel · Python · SQLite",
    "problem": "What happens to reported sales when an invoice is cancelled, a quantity is negative, a customer ID is blank or two lines look identical?",
    "process": "Keep each source row number. Normalize description whitespace, preserve blank customer IDs and classify signed transactions. Isolate exact source-line repeats in a separate ledger. Reconcile the two ledgers to the signed source total in integer cents.",
    "chartTitle": "Signed sales value by line treatment",
    "note": "The previews show matched rows from the original data and the transformation. Identical lines can represent legitimate purchases. Adapted from Daqing Chen, UCI Machine Learning Repository, under CC BY 4.0.",
    "excerpt": "SELECT treatment, SUM(lines) AS lines, SUM(cents) AS cents\nFROM summary GROUP BY treatment",
    "url": "https://archive.ics.uci.edu/dataset/352/online+retail"
  },
  {
    "id": "campaigns",
    "slug": "campaign-conversion",
    "title": "How does campaign conversion vary by contact type?",
    "source": "UCI Bank Marketing",
    "tools": "SQLite · Python",
    "problem": "What share of campaign records ended in a term-deposit subscription for each last contact type?",
    "process": "Pool campaign records across months by last recorded contact type. Divide subscriptions by all records in that group, including a separate group for unknown contact types.",
    "chartTitle": "Term-deposit subscription rate by contact type",
    "note": "The file records the last contact for each observation. Targeting and customer mix can affect group rates. Source credit: S. Moro, P. Cortez and P. Rita, UCI Machine Learning Repository, CC BY 4.0.",
    "excerpt": "100.0 * SUM(subscribed) / COUNT(*) AS rate\nFROM contacts GROUP BY channel",
    "url": "https://archive.ics.uci.edu/dataset/222/bank+marketing"
  },
  {
    "id": "retention",
    "slug": "customer-retention-cohort",
    "title": "When do retail customers buy again?",
    "source": "UCI Online Retail II",
    "tools": "SQLite · Python · ECharts",
    "problem": "What share of the customers first seen buying in each calendar month returns to buy in later months?",
    "process": "Read both years, exclude cancellations, unidentified customers and nonpositive quantities or prices, and count each customer once per purchase month. Group customers by their first observed purchase and divide each later month’s buyers by that original cohort size.",
    "chartTitle": "Customers buying by month since first observed purchase",
    "note": "Month zero is the acquisition baseline. The final partial month and future cells are omitted. A customer can skip a month and return later. Adapted from Daqing Chen, UCI Machine Learning Repository, under CC BY 4.0.",
    "excerpt": "SELECT customer, MIN(month) AS cohort\nFROM purchases GROUP BY customer",
    "url": "https://archive.ics.uci.edu/dataset/502/online+retail+ii"
  }
] as const;
