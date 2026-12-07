import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://nandanchaurashiya.github.io",
    title: "Freelance Data Analyst Portfolio",
    description: "Freelance data analyst portfolio",
    author: "Portfolio",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: false,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [],
  shareLinks: [],
});