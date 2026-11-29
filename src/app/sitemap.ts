import type { MetadataRoute } from "next";

const siteUrl = "https://samgrotech-website.vercel.app";
const lastContentUpdate = new Date("2026-11-28T17:53:18.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: lastContentUpdate,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/samuel-growther`,
      lastModified: lastContentUpdate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
