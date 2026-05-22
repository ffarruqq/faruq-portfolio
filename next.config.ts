import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/case-studies/nutrition-international',
        destination: '/projects/nutrition-international',
        permanent: true,
      },
      {
        source: '/case-studies/racing-date',
        destination: '/projects/racing-date',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
