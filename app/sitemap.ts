import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://silomusic.com";
  const routes = [
    "",
    "/about",
    "/features",
    "/pricing",
    "/docs",
    "/status",
    "/changelog",
    "/terms",
    "/privacy",
    "/contact",
    "/support",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/docs" ? 0.9 : 0.7,
  }));
}
