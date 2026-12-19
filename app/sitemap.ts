import type { MetadataRoute } from "next";
import { GUIDE_PATH, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: "2026-12-19" },
    { url: `${SITE_URL}${GUIDE_PATH}`, lastModified: "2026-12-19" },
  ];
}
