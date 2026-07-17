import type { CapacitorConfig } from '@capacitor/cli';

// Native shell config. After `npm run build`, run:
//   npx cap add android   (and/or)   npx cap add ios
//   npm run cap:sync
// then open the native project with `npm run cap:android` / `npm run cap:ios`.
const config: CapacitorConfig = {
  appId: 'com.nahwquest.app',
  appName: 'Nahw Quest',
  webDir: 'dist',
  backgroundColor: '#f3f2f2',
};

export default config;
