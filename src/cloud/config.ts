export interface FirebaseConfig {
  readonly apiKey: string
  readonly authDomain: string
  readonly projectId: string
  readonly appId: string
}

export interface CloudConfig {
  readonly apiUrl: string
  readonly firebase: FirebaseConfig
}

type Env = Readonly<Record<string, unknown>>

function textOf(env: Env, key: string): string {
  const value = env[key]
  return typeof value === 'string' ? value.trim() : ''
}

export function readConfig(env: Env): CloudConfig | null {
  const apiUrl = textOf(env, 'VITE_API_URL').replace(/\/+$/, '')
  const firebase: FirebaseConfig = {
    apiKey: textOf(env, 'VITE_FIREBASE_API_KEY'),
    authDomain: textOf(env, 'VITE_FIREBASE_AUTH_DOMAIN'),
    projectId: textOf(env, 'VITE_FIREBASE_PROJECT_ID'),
    appId: textOf(env, 'VITE_FIREBASE_APP_ID'),
  }
  const isComplete = apiUrl.startsWith('https://') && Object.values(firebase).every(Boolean)
  return isComplete ? { apiUrl, firebase } : null
}
