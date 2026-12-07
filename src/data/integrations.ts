// Public, client-side IDs only. None of these are secrets: each service is
// designed to have its key visible in page source. Leave a value empty to
// switch that integration off (the page falls back to a plain link or text).
export const integrations = {
  // Web3Forms "Portfolio Contact" form (submissions go to the owner's inbox).
  web3formsKey: "bb91b850-db2d-45b9-b933-806543c5dbcc",
  // Tally "Free Data & Dashboard Mini-Audit" form id (tally.so/r/<id>).
  tallyFormId: "J162PX",
  // Cal.com booking links.
  calUser: "nandan-chaurashiya-38z4ey",
  calShort: "15min",
  calLong: "30min",
  // Umami Cloud website id (cookieless analytics). Empty = no tracking script.
  umamiWebsiteId: "c15cab3f-ae40-494c-b3ab-f2ae9a04a7c7",
  umamiSrc: "https://cloud.umami.is/script.js",
};

export const calUrl = (slug: string) =>
  integrations.calUser ? `https://cal.com/${integrations.calUser}/${slug}` : "";
