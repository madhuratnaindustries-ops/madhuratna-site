import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/firebase/settings";
import { getProjects } from "@/lib/firebase/projects";

const routes = [
  "",
  "/about",
  "/capabilities",
  "/materials",
  "/projects",
  "/warehousing-leasing",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const company = await getSiteSettings();
  const base = `https://${company.domain}`;
  const projects = await getProjects();

  const staticEntries = routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const projectEntries = projects.map((project) => ({
    url: `${base}/projects/${project.slug}`,
    lastModified: new Date(project.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...projectEntries];
}
