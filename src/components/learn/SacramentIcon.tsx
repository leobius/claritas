import type { SacramentId } from '../../content/learn/sacraments'

const PATHS: Readonly<Record<SacramentId, readonly string[]>> = {
  batismo: ['M32 10 C24 22 18 30 18 38 a14 14 0 0 0 28 0 C46 30 40 22 32 10 Z', 'M26 40 a6 6 0 0 0 6 6'],
  crisma: ['M22 26 h20 v26 a4 4 0 0 1 -4 4 h-12 a4 4 0 0 1 -4 -4 Z', 'M27 26 v-8 h10 v8', 'M32 8 C29 12 29 15 32 17 C35 15 35 12 32 8 Z'],
  eucaristia: ['M20 30 h24 l-3 10 a9 9 0 0 1 -18 0 Z', 'M32 49 v8 M24 57 h16', 'M32 8 a8 8 0 1 0 0.01 0 Z'],
  confissao: ['M14 52 V22 a18 18 0 0 1 36 0 V52 Z', 'M32 14 v38 M22 30 h20 M22 38 h20'],
  uncao: ['M24 20 h16 v8 a12 12 0 1 1 -16 0 Z', 'M28 12 h8 v8 h-8 Z', 'M32 36 v8 M28 40 h8'],
  ordem: ['M18 34 c4 -10 8 -14 14 -14 s10 4 14 14', 'M14 40 l8 -6 M50 40 l-8 -6', 'M32 20 V8 M27 13 h10', 'M20 44 h24 v12 h-24 Z'],
  matrimonio: ['M24 22 a12 12 0 1 0 0.01 0 Z', 'M40 22 a12 12 0 1 0 0.01 0 Z', 'M32 6 v10 M27 11 h10'],
}

export function SacramentIcon({ id }: { readonly id: SacramentId }) {
  return (
    <svg className="sacrament-icon" viewBox="0 0 64 64" aria-hidden="true" key={id}>
      {PATHS[id].map((d, i) => (
        <path key={d} d={d} pathLength={1} style={{ animationDelay: `${i * 220}ms` }} />
      ))}
    </svg>
  )
}
