import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// TODO: replace with your project URL once a custom domain is set.
const BASE_URL = "";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/services/commercial-office-cleaning", changefreq: "monthly", priority: "0.8" },
  { path: "/services/gym-yoga-centre-cleaning", changefreq: "monthly", priority: "0.8" },
  { path: "/services/medical-centre-cleaning", changefreq: "monthly", priority: "0.8" },
  { path: "/services/bar-restaurant-cleaning", changefreq: "monthly", priority: "0.8" },
  { path: "/services/schools-childcare-cleaning", changefreq: "monthly", priority: "0.8" },
  { path: "/services/carpet-window-cleaning", changefreq: "monthly", priority: "0.8" },
  { path: "/services/concrete-high-pressure-cleaning", changefreq: "monthly", priority: "0.8" },
  { path: "/services/bathroom-hygiene", changefreq: "monthly", priority: "0.8" },
  { path: "/services/waste-management", changefreq: "monthly", priority: "0.8" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
