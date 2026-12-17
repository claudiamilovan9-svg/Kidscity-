import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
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
