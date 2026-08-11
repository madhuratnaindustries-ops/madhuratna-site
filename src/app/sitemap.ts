import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { projects } from "@/data/projects";

const routes = [
  "",
  "/about",
  "/capabilities",
  "/materials",
  "/projects",
  "/warehousing-leasing",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${company.domain}`;
  const projectRoutes = projects.map((project) => `/projects/${project.slug}`);

  return [...routes, ...projectRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
