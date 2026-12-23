import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.leobius.claritas',
  appName: 'Claritas',
  webDir: 'dist',
  android: { backgroundColor: '#efeee9', minWebViewVersion: 111 },
  server: { errorPath: 'atualizar.html' },
  plugins: {
    LocalNotifications: { smallIcon: 'ic_aviso', iconColor: '#2f5687' },
    SystemBars: { insetsHandling: 'css', initialViewportFitValueHint: 'cover' },
  },
}

export default config
