import { defineConfig, devices } from '@playwright/test';

// The click tests: a test browser opens the finished app (the folder "out") and plays all the games.
const address = `http://127.0.0.1:4173${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/`;
const onGitHub = Boolean(process.env.CI);

export default defineConfig({
  testDir: 'test/ui',
  fullyParallel: true,
  forbidOnly: onGitHub,
  retries: onGitHub ? 1 : 0,
  reporter: onGitHub ? [['list'], ['github']] : 'line',
  use: { baseURL: address },
  webServer: { command: 'node test/ui/server.ts', url: address },
  projects: [
    { name: 'android', use: devices['Pixel 7'] },
    // The browser of iPhones needs extra programs on Linux. So this part only runs on GitHub.
    ...(onGitHub ? [{ name: 'iphone', use: devices['iPhone 15'] }] : []),
  ],
});
