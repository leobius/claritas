import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.leobius.missario',
  appName: 'Missário',
  webDir: 'dist',
  android: { backgroundColor: '#efeee9' },
  plugins: {
    SystemBars: { insetsHandling: 'css', initialViewportFitValueHint: 'cover' },
  },
}

export default config
