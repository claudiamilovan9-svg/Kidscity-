import type { NextConfig } from "next";

const socialLinks = ["facebook", "instagram", "tiktok"].flatMap(channel =>
  ["", "/gratuit", "/weekend"].map(path => ({
    source: "/" + channel + path,
    destination: path || "/",
  }))
);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return socialLinks;
  },
  async headers() {
    return [...socialLinks.map(({source}) => ({source, headers:[{key:"X-Robots-Tag", value:"noindex, follow"}]})), {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=()" },
      ],
    }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.supabase.co" },
      { protocol: "https", hostname: "www.magic-town.ro", pathname: "/wp-content/uploads/2022/05/IMG_0698-scaled.jpg", search: "" },
      { protocol: "https", hostname: "www.magic-town.ro", pathname: "/wp-content/uploads/2022/05/IMG_0692-scaled.jpg", search: "" },
      { protocol: "https", hostname: "www.magic-town.ro", pathname: "/wp-content/uploads/2022/05/IMG_0689-scaled.jpg", search: "" }
    ]
  }
};

export default nextConfig;
