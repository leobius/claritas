import { Capacitor } from '@capacitor/core'
import type { FirebaseAuthenticationPlugin, User } from '@capacitor-firebase/authentication'
import type { AuthPort, AuthUser } from './backend'
import type { FirebaseConfig } from './config'
import { CloudError } from './errors'
import { toCloudError } from './firebaseErrors'

const RECENT_MS = 4 * 60_000

interface Loaded {
  readonly plugin: FirebaseAuthenticationPlugin
}

async function openInBrowser(config: FirebaseConfig): Promise<void> {
  const [{ getApps, initializeApp }, { getAuth }] = await Promise.all([import('firebase/app'), import('firebase/auth')])
  if (getApps().length === 0) initializeApp(config)
  await getAuth().authStateReady()
}

async function load(config: FirebaseConfig): Promise<Loaded> {
  const { FirebaseAuthentication: plugin } = await import('@capacitor-firebase/authentication')
  if (!Capacitor.isNativePlatform()) await openInBrowser(config)
  await plugin.setLanguageCode({ languageCode: 'pt-BR' })
  return { plugin }
}

function toUser(user: User | null): AuthUser {
  if (!user) throw new CloudError('sem-conta')
  return { id: user.uid, email: user.email, isEmailConfirmed: user.emailVerified }
}

async function sendFirstConfirmation(plugin: FirebaseAuthenticationPlugin): Promise<void> {
  try {
    await plugin.sendEmailVerification()
  } catch (error) {
    console.error('O e-mail de confirmação não saiu', toCloudError(error).code)
  }
}

export function firebaseAuth(config: FirebaseConfig): AuthPort {
  let loading: Promise<Loaded> | null = null

  const run = async <T>(ask: (plugin: FirebaseAuthenticationPlugin) => Promise<T>): Promise<T> => {
    loading ??= load(config)
    try {
      return await ask((await loading.catch(forget)).plugin)
    } catch (error) {
      throw toCloudError(error)
    }
  }
  const forget = (error: unknown): never => {
    loading = null
    throw error
  }

  return {
    current: () => run(async (plugin) => {
      const { user } = await plugin.getCurrentUser()
      return user && toUser(user)
    }),
    refresh: () => run(async (plugin) => {
      const before = await plugin.getCurrentUser()
      if (!before.user) return null
      await plugin.reload()
      const { user } = await plugin.getCurrentUser()
      if (user?.emailVerified) await plugin.getIdToken({ forceRefresh: true })
      return user && toUser(user)
    }),
    enterWithGoogle: () => run(async (plugin) => toUser((await plugin.signInWithGoogle()).user)),
    enterWithPassword: (email, password) => run(async (plugin) => toUser((await plugin.signInWithEmailAndPassword({ email, password })).user)),
    createWithPassword: (email, password) => run(async (plugin) => {
      const { user } = await plugin.createUserWithEmailAndPassword({ email, password })
      await sendFirstConfirmation(plugin)
      return toUser(user)
    }),
    sendConfirmation: () => run((plugin) => plugin.sendEmailVerification()),
    sendNewPassword: (email) => run(async (plugin) => {
      await plugin.sendPasswordResetEmail({ email }).catch((error: unknown) => {
        if (toCloudError(error).code !== 'senha-errada') throw error
      })
    }),
    token: (isFresh = false) => run(async (plugin) => {
      const { user } = await plugin.getCurrentUser()
      return user ? (await plugin.getIdToken({ forceRefresh: isFresh })).token : null
    }),
    isRecent: () => run(async (plugin) => Date.now() - (await plugin.getIdTokenResult()).authTime < RECENT_MS),
    leave: () => run((plugin) => plugin.signOut()),
    deleteUser: () => run((plugin) => plugin.deleteUser()),
  }
}
