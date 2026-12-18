import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  use: {
    baseURL: "http://127.0.0.1:5181",
    channel: process.env.PW_CHROMIUM ? "chromium" : "chrome",
    reducedMotion: "reduce",
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  webServer: {
    command: "npm run dev -- --port 5181 --strictPort --host 127.0.0.1",
    url: "http://127.0.0.1:5181",
  },
});
