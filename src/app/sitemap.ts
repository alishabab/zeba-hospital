import type { MetadataRoute } from "next";
import { data } from "@/lib/data";
import { absoluteUrl, pagePaths } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.values(pagePaths),
    ...data.departments.map((department) => `/departments/${department.slug}/`),
  ].map((path) => ({ url: absoluteUrl(path) }));
}
