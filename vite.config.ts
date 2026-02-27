/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { execSync } from "child_process";
import path from "path";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import { visualizer } from "rollup-plugin-visualizer";

function getGitInfo() {
  try {
    return {
      commitHash: execSync("git rev-parse --short HEAD").toString().trim(),
      branch: execSync("git branch --show-current").toString().trim(),
      commitDate: execSync("git log -1 --format=%ci").toString().trim(),
      commitMessage: execSync("git log -1 --format=%B").toString().trim(),
    };
  } catch {
    return { commitHash: "unknown", branch: "unknown", commitDate: "unknown" };
  }
}

const gitInfo = getGitInfo();

export default defineConfig({
  define: {
    __GIT_COMMIT_HASH__: JSON.stringify(gitInfo.commitHash),
    __GIT_BRANCH__: JSON.stringify(gitInfo.branch),
    __GIT_COMMIT_DATE__: JSON.stringify(gitInfo.commitDate),
    __GIT_COMMIT_MESSAGE__: JSON.stringify(gitInfo.commitMessage),
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
  base: "./",
  server: {
    port: 3000,
  },

  plugins: [
    react({
      babel: {
        plugins: [
          [
            "@emotion",
            {
              sourceMap: true,
              autoLabel: "dev-only",
              labelFormat: "[local]",
            },
          ],
        ],
      },
    }),
    svgr({
      svgrOptions: {
        exportType: "named",
        ref: true,
        svgo: false,
        titleProp: true,
      },
      include: "**/*.svg",
    }),
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
      filename: "dist/stats.html",
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@/components": path.resolve(__dirname, "./src/components"),
      "@/pages": path.resolve(__dirname, "./src/pages"),
      "@/hooks": path.resolve(__dirname, "./src/hooks"),
      "@/store": path.resolve(__dirname, "./src/store"),
      "@/types": path.resolve(__dirname, "./src/types"),
      "@/utils": path.resolve(__dirname, "./src/utils"),
      "@/constants": path.resolve(__dirname, "./src/constants"),
      "@/styles": path.resolve(__dirname, "./src/styles"),
      "@/assets": path.resolve(__dirname, "./src/assets"),
    },
  },
  assetsInclude: ["**/*.otf", "**/*.woff", "**/*.woff2"],
});
