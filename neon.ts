import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  auth: false,
  // Scrap Circle API (rates, contact details, admin login)
  functions: {
    api: {
      name: "Scrap Circle API",
      source: "./functions/api.ts",
      env: {
        ADMIN_USERNAME: { value: process.env.ADMIN_USERNAME, required: true },
        ADMIN_PASSWORD: { value: process.env.ADMIN_PASSWORD, required: true },
        ADMIN_TOKEN_SECRET: { value: process.env.ADMIN_TOKEN_SECRET, required: true },
      },
    },
  },
  branch: (branch) => {
    if (branch.isDefault) return {};
    if (!branch.exists) return { ttl: "7d" };
    return {};
  },
});
