"use client";

import { Analytics } from "@vercel/analytics/next";

export default function SiteAnalytics() {
  return <Analytics beforeSend={(event) => {
    try {
      const url = new URL(event.url, window.location.origin);
      const publicPaths = new Set(["/", "/activitati", "/evenimente", "/cinema-pentru-copii", "/harta", "/gratuit", "/aniversari", "/evenimente-speciale", "/furnizori", "/pentru-furnizori"]);
      if (event.type !== "pageview" || !publicPaths.has(url.pathname)) return null;
      url.search = "";
      url.hash = "";
      return { ...event, url: url.toString() };
    } catch { return null; }
  }} />;
}
