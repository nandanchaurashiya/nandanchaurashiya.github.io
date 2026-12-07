---
title: "Power BI sharing and licensing explained for small businesses"
description: "Who needs Power BI Pro, when Premium Per User or Fabric capacity makes sense, and why Publish to web is not a safe way to share business reports."
answer: "To share a report in the Power BI service, the author and every viewer usually need Power BI Pro or Premium Per User. Free-licence users can view shared content only when the workspace runs on Fabric F64 or Premium P1 capacity or larger. Publish to web makes a report public to anyone."
pubDatetime: 2026-12-07T00:00:00Z
tags: ["power-bi", "licensing", "sharing"]
---

Power BI Desktop is free to download, so many small teams build a good report and then hit a wall: "How do I let my manager, my accountant or my client see it?" The answer depends on licences, and the rules are easy to misread. This guide sums up what Microsoft documents today and what it means for a team of five to fifty people.

*Licensing and prices change. Everything below was checked against Microsoft's documentation and pricing page in December 2026; check the links at the end before you buy.*

## The three ways people "share" a Power BI report

1. **Send the .pbix file.** Anyone with Power BI Desktop (free, Windows) can open it. No licence is needed, but the recipient gets a copy of all the data in the file and you lose control of versions. Fine for one analyst handing work to another; poor for a business report.
2. **Publish to the Power BI service and share inside your organisation.** This is the normal route: a workspace, a report and a link or an app. Licences apply here.
3. **Publish to web.** Creates a public link or embed code. Covered below, because it is often used by mistake.

## The licence types in one table

| Licence | What it is | Listed US price |
|---|---|---|
| Free | Lets a user sign in to the service and work in *My workspace* | $0 |
| Power BI Pro | Per-user licence to publish, share and view shared content | $14.00 per user/month, paid yearly |
| Premium Per User (PPU) | Pro plus premium features (larger models, more frequent refresh and more) | $24.00 per user/month, paid yearly |
| Fabric capacity (F SKUs) | Organisation-wide capacity billed by size, not per user | Varies by size |

Prices are Microsoft's US list prices; local prices and taxes differ.

## Rule 1: Pro shares with Pro

Microsoft's licensing page states that only Power BI Pro users can publish, share or consume other Pro users' content, unless that content sits in a Premium capacity. In practice, in a normal "Pro workspace":

- the person who publishes needs **Pro** (or PPU);
- every person who opens the report in the service also needs **Pro** (or PPU).

A colleague with only a Free licence cannot view a report you share from a Pro workspace.

## Rule 2: PPU shares with PPU

Premium Per User adds features, but it narrows sharing. Content in a PPU workspace can be viewed only by users who also have PPU, unless the workspace is on Premium capacity. If you buy PPU for one power user and keep Pro for everyone else, the Pro users cannot open the PPU workspace's reports. Plan PPU for the whole group that needs the content, or not at all.

## Rule 3: Free viewers need F64 or larger

Fabric capacity is bought for the organisation and assigned to workspaces. Microsoft's Fabric licensing page is specific:

- on **F64 or larger** (and Premium **P1** and above), users with only a Free licence and a viewer role can view Power BI content;
- on F SKUs **smaller than F64** (F2 to F32), each user viewing Power BI content must have Pro, PPU or a trial.

That difference matters for budgets. A small F SKU is useful for other Fabric workloads, but it does not remove the per-viewer Pro requirement for Power BI reports. F64 is a large commitment for a small business; below roughly a few hundred viewers, Pro licences are usually the simpler choice. Do the arithmetic with current prices for your own headcount.

## Rule 4: Publish to web means public

Publish to web generates a link that anyone on the internet can open without signing in. Microsoft's documentation warns not to use it for confidential or proprietary information. Your Power BI administrator controls a tenant setting that can turn it off or limit it to specific security groups.

Use it for genuinely public data, for example a published dataset on a website. Never use it to "save licence costs" on sales, payroll or customer reports. The link can be forwarded, indexed and copied, and you cannot tell who has seen it.

## What this means for a typical small business

**Scenario A: one analyst, a manager and two department heads read the reports.**
Four Pro licences. Publish to a shared workspace, package it as an app and share the app. This is the most common and cheapest correct setup.

**Scenario B: one analyst builds; twenty staff need to read one sales dashboard.**
Either twenty-one Pro licences, or reconsider the format. If most readers only need a weekly snapshot, a PDF or an Excel summary sent by the analyst may be enough. Note that email subscriptions and Analyze in Excel still require the recipients to have access, and a licence, in the service. Compare the cost of each option with how people actually read the report.

**Scenario C: you report to an external client.**
Sharing outside your organisation brings guest access (Microsoft Entra B2B) and your tenant settings into play, and licensing for guests follows its own rules. Check Microsoft's current external-sharing documentation for your setup before promising a client access. A safe interim option is a scheduled PDF export or a separate workbook you send.

**Scenario D: you need refreshes more than eight times a day or a very large model.**
Look at PPU for the people involved, keeping in mind Rule 2.

## Sharing checklist before you publish

1. Who will open the report, and which licence does each person have today?
2. Is the workspace a normal Pro workspace, PPU or on capacity (and which size)?
3. Is any of the data confidential? Then Publish to web is out.
4. Will viewers need row-level security (for example each regional manager sees only their region)? Set it up and test it with **View as** before sharing.
5. Do you have an owner for the workspace who is not you, so access survives holidays and job changes?

## Sources

- Microsoft Learn: [Power BI service features by license type](https://learn.microsoft.com/en-us/power-bi/fundamentals/service-features-license-type)
- Microsoft Learn: [Microsoft Fabric licenses](https://learn.microsoft.com/en-us/fabric/enterprise/licenses)
- Microsoft Learn: [Publish to web from Power BI](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web)
- Microsoft: [Power BI pricing](https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing)

If your report is slow once it is shared, the [Power BI speed guide](/blog/slow-power-bi-report) covers the usual causes.
