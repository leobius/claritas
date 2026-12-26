/// <reference types="@capacitor-firebase/authentication" />
import type { CapacitorConfig } from '@capacitor/cli'

const IOS_PLUGINS = ['@capacitor/app', '@capacitor/filesystem', '@capacitor/local-notifications', '@capacitor/share', '@capgo/capacitor-media-session']

const config: CapacitorConfig = {
  appId: 'com.leobius.claritas',
  appName: 'Claritas',
  webDir: 'dist',
  android: { backgroundColor: '#efeee9', minWebViewVersion: 111 },
  ios: { includePlugins: IOS_PLUGINS },
  server: { errorPath: 'atualizar.html' },
  plugins: {
    FirebaseAuthentication: { skipNativeAuth: false, providers: ['google.com'] },
    LocalNotifications: { smallIcon: 'ic_aviso', iconColor: '#2f5687' },
    SystemBars: { insetsHandling: 'css', initialViewportFitValueHint: 'cover' },
  },
}

export default config
