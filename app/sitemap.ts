
import type { MetadataRoute } from "next";

const BASE_URL = "https://scanty-website.enzonic.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/projects",
    "/services",
    "/about",
    "/contact",
  ];

  return pages.map((page) => ({
    url: `${BASE_URL}${page}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: page === "" ? 1 : 0.8,
  }));
}
