import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react'
import { storedChanges } from '../storage/changes'
import { CloudContext, type Cloud } from './client'
import { CLOUD_OFF } from './cloudOff'
import { CopyContext, type CloudCopyApi } from './copyContext'
import { openCloud, type CloudService } from './service'

const OPENING_MS = 2_000

function useCloudKeeper({ session, copy }: CloudService, person: string | null, isWaitingForEmail: boolean): void {
  const [insideAtOpening] = useState(person)

  useEffect(() => {
    const opening = setTimeout(() => void session.check(), OPENING_MS)
    return () => clearTimeout(opening)
  }, [session])

  useEffect(() => {
    if (!isWaitingForEmail) return
    const look = () => {
      if (document.visibilityState === 'visible') void session.check()
    }
    document.addEventListener('visibilitychange', look)
    return () => document.removeEventListener('visibilitychange', look)
  }, [session, isWaitingForEmail])

  useEffect(() => {
    if (!person) return
    const starting = setTimeout(() => void copy.start(person), person === insideAtOpening ? OPENING_MS : 0)
    return () => {
      clearTimeout(starting)
      copy.stop()
    }
  }, [copy, person, insideAtOpening])

  useEffect(() => {
    const flush = () => void copy.flush()
    const stopListening = storedChanges.listen(copy.changed)
    window.addEventListener('online', flush)
    document.addEventListener('visibilitychange', flush)
    return () => {
      stopListening()
      window.removeEventListener('online', flush)
      document.removeEventListener('visibilitychange', flush)
    }
  }, [copy])
}

interface OnProps {
  readonly service: CloudService
  readonly children: ReactNode
}

function CloudOn({ service, children }: OnProps) {
  const { copy, account, wall } = service
  const session = useSyncExternalStore(service.session.subscribe, service.session.read)
  const state = useSyncExternalStore(copy.subscribe, copy.read)
  const isInside = session.status === 'dentro'
  useCloudKeeper(service, isInside ? service.session.person() : null, isInside && !session.isEmailConfirmed)
  const cloud = useMemo<Cloud>(() => ({ session, account, wall }), [session, account, wall])
  const copyApi = useMemo<CloudCopyApi>(() => ({ ...state, join: copy.join, keepApart: copy.keepApart }), [state, copy])
  return (
    <CloudContext value={cloud}>
      <CopyContext value={copyApi}>{children}</CopyContext>
    </CloudContext>
  )
}

export function CloudProvider({ children }: { readonly children: ReactNode }) {
  const [service] = useState(openCloud)
  return service ? <CloudOn service={service}>{children}</CloudOn> : <CloudContext value={CLOUD_OFF}>{children}</CloudContext>
}
