import { useLayoutEffect } from 'react'
import { useKeepAwake } from '../../app/presence'

export function useImmersive(): void {
  useKeepAwake()
  useLayoutEffect(() => {
    const { dataset } = document.documentElement
    dataset.tela = 'cheia'
    return () => {
      delete dataset.tela
    }
  }, [])
}
