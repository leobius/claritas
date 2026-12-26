import type { CopyApi, WallApi } from './client'
import type { Profile, ProfileInput } from './contract'

export interface AuthUser {
  readonly id: string
  readonly email: string | null
  readonly isEmailConfirmed: boolean
}

export interface AuthPort {
  readonly current: () => Promise<AuthUser | null>
  readonly refresh: () => Promise<AuthUser | null>
  readonly enterWithGoogle: () => Promise<AuthUser>
  readonly enterWithPassword: (email: string, password: string) => Promise<AuthUser>
  readonly createWithPassword: (email: string, password: string) => Promise<AuthUser>
  readonly sendNewPassword: (email: string) => Promise<void>
  readonly sendConfirmation: () => Promise<void>
  readonly token: (isFresh?: boolean) => Promise<string | null>
  readonly isRecent: () => Promise<boolean>
  readonly leave: () => Promise<void>
  readonly deleteUser: () => Promise<void>
}

export interface ProfileApi {
  readonly readProfile: () => Promise<Profile | null>
  readonly saveProfile: (input: ProfileInput) => Promise<Profile>
  readonly deleteProfile: () => Promise<void>
}

export interface Backend {
  readonly auth: AuthPort
  readonly profile: ProfileApi
  readonly copy: CopyApi
  readonly wall: WallApi
}
