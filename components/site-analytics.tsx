"use client";

import { Analytics } from "@vercel/analytics/next";
import { PUBLIC_SITEMAP_PATHS } from "@/lib/seo";

export default function SiteAnalytics() {
  return <Analytics beforeSend={(event) => {
    try {
      const url = new URL(event.url, window.location.origin);
      const publicPaths = new Set<string>([...PUBLIC_SITEMAP_PATHS, "/sr"]);
      if (event.type !== "pageview" || (!publicPaths.has(url.pathname) && !/^\/furnizori\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(url.pathname))) return null;
      url.search = "";
      url.hash = "";
      return { ...event, url: url.toString() };
    } catch { return null; }
  }} />;
}
