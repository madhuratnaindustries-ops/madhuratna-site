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
  const projectRoutes = projects.map((project) => `/projects/${project.slug}`);

  return [...routes, ...projectRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
