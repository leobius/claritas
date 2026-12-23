import type { Point } from './directory'

const OPTIONS: PositionOptions = { enableHighAccuracy: false, timeout: 15_000, maximumAge: 600_000 }

export type LocationResult = { readonly ok: true; readonly point: Point } | { readonly ok: false; readonly reason: 'negado' | 'falhou' }

export function whereAmI(): Promise<LocationResult> {
  return new Promise((resolve) => {
    if (!('geolocation' in navigator)) {
      resolve({ ok: false, reason: 'falhou' })
      return
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ ok: true, point: { lat: coords.latitude, lon: coords.longitude } }),
      (error) => resolve({ ok: false, reason: error.code === error.PERMISSION_DENIED ? 'negado' : 'falhou' }),
      OPTIONS,
    )
  })
}
