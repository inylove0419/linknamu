import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 개발 서버(npm run dev)를 localhost가 아닌 이 PC의 IP로 열 때 필요합니다. 배포에는 영향 없음.
  allowedDevOrigins: ["172.70.60.11"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
