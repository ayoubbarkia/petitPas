import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  allowedDevOrigins: [
    "f5vqbn7f-3000.euw.devtunnels.ms",
  ],
   experimental: {
    serverActions: {
      allowedOrigins: [
        "f5vqbn7f-3000.euw.devtunnels.ms",
        "localhost:3000",
      ],
    },
  },
};

export default withNextIntl(nextConfig);
