import { App as CapacitorApp } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { useEffect, useRef } from 'react'

export function useBackButton(onBack: () => boolean): void {
  const handler = useRef(onBack)

  useEffect(() => {
    handler.current = onBack
  })

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return
    const listener = CapacitorApp.addListener('backButton', () => {
      if (!handler.current()) void CapacitorApp.minimizeApp()
    })
    return () => {
      void listener.then((l) => l.remove())
    }
  }, [])
}
