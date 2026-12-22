import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
  {
    ignores: [
      "dist/**",
      "coverage/**",
      "test-results/**",
      "playwright-report/**",
      "labs/**",
      ".vercel/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
];
