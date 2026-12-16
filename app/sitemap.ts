import type { MetadataRoute } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://victorchen2004.github.io";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-16"),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}/victor-xucheng-chen-portrait-2026-12.jpg`],
    },
    ...["research", "experience", "materials"].map((page) => ({
      url: `${SITE_URL}/${page}/`,
      lastModified: new Date("2026-12-11"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/privacy/`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
