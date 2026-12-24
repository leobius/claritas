import { App as CapacitorApp } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { useEffect, useRef } from 'react'
import type { Page } from '../navigation/routes'
import { gatheringFrom } from './link'

export function useInviteLinks(onOpen: (page: Page) => void): void {
  const handler = useRef(onOpen)

  useEffect(() => {
    handler.current = onOpen
  })

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return
    const listener = CapacitorApp.addListener('appUrlOpen', ({ url }) => {
      if (gatheringFrom(url)) handler.current({ kind: 'convite', id: url })
    })
    return () => {
      void listener.then((l) => l.remove())
    }
  }, [])
}
