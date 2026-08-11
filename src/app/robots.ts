import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/firebase/settings";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const company = await getSiteSettings();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `https://${company.domain}/sitemap.xml`,
  };
}
