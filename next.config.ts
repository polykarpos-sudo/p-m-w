import type { NextConfig } from "next";

const previewOrigin =
  process.env.V0_PREVIEW_ORIGIN ?? "workspace-b44efgae-aad3f5448a2e2ef2.v0.build";

const nextConfig: NextConfig = {
  ...(process.env.NODE_ENV === "development" && process.env.V0_WORKSPACE_ROOT
    ? {
        experimental: {
          serverActions: { allowedOrigins: [previewOrigin] },
        },
      }
    : {}),
};

export default nextConfig;
