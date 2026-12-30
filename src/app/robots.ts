import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/favicon.ico",
        "/icon-96.png",
        "/icon-192.png",
        "/apple-touch-icon.png",
      ],
    },
    sitemap: "https://aggregator.starlighthotels.in/sitemap.xml",
  };
}
