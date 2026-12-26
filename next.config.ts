import { networkInterfaces } from 'node:os';
import type { NextConfig } from 'next';

// The Wi-Fi addresses of this computer, for example 192.168.0.10.
// Why: in test mode Next.js blocks other devices. With this list your phone can use the app too.
const myAddresses = Object.values(networkInterfaces())
  .flatMap((list) => list ?? [])
  .filter(({ family, internal }) => family === 'IPv4' && !internal)
  .map(({ address }) => address);

const config: NextConfig = {
  // "npm run build" makes plain files in the folder "out". So the app needs no server.
  output: 'export',
  // Every page gets its own folder, like race/index.html. This works on every web host.
  trailingSlash: true,
  // On GitHub Pages the app lives in a subfolder: /i-am-das. On your computer this is empty.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  allowedDevOrigins: myAddresses,
  // Hide the small Next.js button. On a phone it is on top of the "der" button.
  devIndicators: false,
  // Do not make an AGENTS.md file. The notes for AI tools are in CLAUDE.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
