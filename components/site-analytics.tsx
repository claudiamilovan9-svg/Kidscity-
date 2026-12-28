"use client";

import { Analytics } from "@vercel/analytics/next";
import { PUBLIC_SITEMAP_PATHS } from "@/lib/seo";

export default function SiteAnalytics() {
  return <Analytics beforeSend={(event) => {
    try {
      const url = new URL(event.url, window.location.origin);
      const publicPaths = new Set<string>([...PUBLIC_SITEMAP_PATHS, "/sr"]);
      // Only fixed campaign paths. Drop query strings, including platform click IDs.
      const social = /^\/(facebook|instagram|tiktok)(\/(gratuit|weekend))?$/.test(url.pathname);
      if (event.type !== "pageview" || (!social && !publicPaths.has(url.pathname) && !/^\/furnizori\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(url.pathname))) return null;
      url.search = "";
      url.hash = "";
      return { ...event, url: url.toString() };
    } catch { return null; }
  }} />;
}
