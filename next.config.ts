import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // the redesign was previewed at /v2 before it became the site
    return [
      { source: "/v2", destination: "/", permanent: false },
      { source: "/v2/thank-you", destination: "/thank-you", permanent: false },
    ];
  },
};

export default nextConfig;
