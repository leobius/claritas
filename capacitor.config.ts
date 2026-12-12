import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.leobius.claritas',
  appName: 'Claritas',
  webDir: 'dist',
  android: { backgroundColor: '#efeee9' },
  plugins: {
    SystemBars: { insetsHandling: 'css', initialViewportFitValueHint: 'cover' },
  },
}

export default config
