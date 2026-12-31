import type { MetadataRoute } from "next";
import { caseUpdated } from "@/lib/case-notes";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { guides } from "@/lib/guides";
import { contentUpdated, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/services", "/work", "/guides",
    ...services.map(s => `/services/${s.slug}`),
    ...projects.map(p => `/work/${p.slug}`),
    ...guides.map(g => `/guides/${g.slug}`)];
  const updated = new Set(["/", "/about", "/services", "/guides", ...services.map(s => `/services/${s.slug}`)]);
  return paths.flatMap(path => {
    const zh = siteUrl + (path === "/" ? "" : path);
    const en = siteUrl + `/en${path === "/" ? "" : path}`;
    const revised = ["/", "/work", "/services", "/services/company-website", "/services/international-website"].includes(path);
    return [zh, en].map(url => {
      const previousDate = ["/", "/about", "/services"].includes(path) || url === en ? "2026-11-06" : guides.find(g => path === `/guides/${g.slug}`)?.updated ?? (updated.has(path) ? "2026-11-05" : contentUpdated);
      const isCase = path.startsWith("/work/");
      return { url, ...(isCase && { images: [siteUrl + "/images/cases/" + path.slice(6) + ".webp"] }),
        lastModified: revised ? "2027-01-01" : isCase ? caseUpdated : previousDate, alternates: { languages: { "zh-CN": zh, en } } };
    });
  });
}
