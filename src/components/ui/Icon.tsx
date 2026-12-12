const PATHS = {
  hoje: 'M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
  calendario: 'M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v10a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-10ZM4 10h16M8.5 3v4M15.5 3v4M12 13v4M10 15h4',
  missario: 'M7 4h10M8 4c0 5 1.5 7.5 4 7.5S16 9 16 4M12 11.5V18M8.5 20h7M10 18h4',
  oracoes: 'M10 10.5h4V20h-4zM12 10.5V8.5M12 3.5c1.3 1.5 1.6 2.8 0 4.3-1.6-1.5-1.3-2.8 0-4.3ZM7.5 20h9',
  aprender: 'M3.5 6.5c3-1.3 5.8-1.3 8.5.5v13c-2.7-1.8-5.5-1.8-8.5-.5v-13ZM20.5 6.5c-3-1.3-5.8-1.3-8.5.5v13c2.7-1.8 5.5-1.8 8.5-.5v-13Z',
  salvos: 'M7 3.5h10a1 1 0 0 1 1 1V21l-6-4-6 4V4.5a1 1 0 0 1 1-1Z',
  salvosCheio: 'M7 3.5h10a1 1 0 0 1 1 1V21l-6-4-6 4V4.5a1 1 0 0 1 1-1Z',
  ajustes: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
  santos: 'M12 10a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2ZM7 20.5V17a5 5 0 0 1 10 0v3.5M7.8 3.6c2.2-1.5 6.2-1.5 8.4 0',
  voltar: 'M15 5l-7 7 7 7',
  avancar: 'M9 5l7 7-7 7',
  cima: 'M6 15l6-6 6 6',
  baixo: 'M6 9l6 6 6-6',
  fechar: 'M6 6l12 12M18 6L6 18',
  cruz: 'M12 3v18M7 8h10',
  busca: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4',
  compartilhar: 'M12 15V3.5M7.5 8 12 3.5 16.5 8M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5',
  ajuda: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.6 9.3a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 17h.01',
  audio: 'M4 10v4h3.5L12 18V6L7.5 10H4ZM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11',
  terco: 'M12 3a5 5 0 1 0 .01 0M12 13v8M9 17.5h6',
  engrenagem: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19.4 13.5l1.6 1.2-2 3.4-1.9-.7a7.5 7.5 0 0 1-2 1.2l-.3 2h-4l-.3-2a7.5 7.5 0 0 1-2-1.2l-1.9.7-2-3.4 1.6-1.2a7.6 7.6 0 0 1 0-3L2.6 9.3l2-3.4 1.9.7a7.5 7.5 0 0 1 2-1.2l.3-2h4l.3 2a7.5 7.5 0 0 1 2 1.2l1.9-.7 2 3.4-1.6 1.2a7.6 7.6 0 0 1 0 3Z',
  check: 'M5 12.5l4.5 4.5L19 7.5',
} as const

export type IconName = keyof typeof PATHS

export function Icon({ name, className }: { readonly name: IconName; readonly className?: string }) {
  return (
    <svg className={['icon', className].filter(Boolean).join(' ')} viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} fill={name === 'salvosCheio' ? 'currentColor' : 'none'} />
    </svg>
  )
}
