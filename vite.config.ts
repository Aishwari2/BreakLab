import deployment from "./vercel.json" with { type: "json" };
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "breaklab-release-version",
      apply: "build",
      generateBundle() {
        const sha = process.env.VERCEL_GIT_COMMIT_SHA;
        if (sha) {
          this.emitFile({ type: "asset", fileName: "version.txt", source: sha });
        }
      },
    },
  ],
  preview: {
    headers: Object.fromEntries(
      deployment.headers[0].headers.map(({ key, value }) => [key, value]),
    ),
  },
  worker: { format: "es" },
  test: { include: ["src/**/*.test.{ts,tsx}"] },
});
