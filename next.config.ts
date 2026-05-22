import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/case-studies/nutrition-international',
        destination: '/work/nutrition-international',
        permanent: true,
      },
      {
        source: '/case-studies/racing-date',
        destination: '/work/racing-date',
        permanent: true,
      },
      {
        source: '/projects',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/projects/nutrition-international',
        destination: '/work/nutrition-international',
        permanent: true,
      },
      {
        source: '/projects/racing-date',
        destination: '/work/racing-date',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
