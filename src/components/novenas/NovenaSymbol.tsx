import type { ReactNode } from 'react'
import type { SymbolName } from '../../novenas/types'

type Drawing = (isOpen: boolean) => ReactNode

const around = (count: number, turn = 0) => Array.from({ length: count }, (_, index) => (360 / count) * index + turn)

const rosa: Drawing = (isOpen) =>
  isOpen ? (
    <>
      {around(5).map((angle) => (
        <path key={`fora-${angle}`} className="flor-clara" d="M0 0C-9-3-9-14 0-15C9-14 9-3 0 0Z" transform={`rotate(${angle})`} />
      ))}
      {around(5, 36).map((angle) => (
        <path key={`meio-${angle}`} className="flor" d="M0 0C-6-2-6-10 0-10.5C6-10 6-2 0 0Z" transform={`rotate(${angle})`} />
      ))}
      <circle className="flor-funda" r="4.4" />
      <path className="risco-claro" d="M-2.6.6A2.7 2.7 0 1 1 1.4 2.3M-.9-.2A1 1 0 1 1 .4.9" />
    </>
  ) : (
    <>
      <path className="risco" d="M0 15V5" />
      <path className="vazio" d="M0-11C6-6 6.5 2 0 6C-6.500 2-6-6 0-11Z" />
      <path className="risco" d="M-5 1.500C-4 6-1 7 0 6.500C1 7 4 6 5 1.500" />
    </>
  )

const lirio: Drawing = (isOpen) =>
  isOpen ? (
    <>
      <path className="folha" d="M0 15V3M0 12C-5 12-7 9-8 6M0 13C4 13 6 11 7 8" />
      <path className="flor-clara" d="M0 4C-9 3-13-4-14-10C-7-10-2-5 0 4ZM0 4C9 3 13-4 14-10C7-10 2-5 0 4Z" />
      <path className="flor" d="M0 4C-6-2-5-11 0-15C5-11 6-2 0 4Z" />
      <path className="risco-ouro" d="M0 1V-7M-1.500 0L-3-5M1.500 0L3-5" />
    </>
  ) : (
    <>
      <path className="risco" d="M0 15V4" />
      <path className="vazio" d="M0-14C4-8 4.500 0 0 5C-4.500 0-4-8 0-14Z" />
    </>
  )

const bastao: Drawing = (isOpen) => (
  <>
    <path className={isOpen ? 'cajado' : 'risco'} d="M1 16L-1-8" />
    {isOpen ? (
      <>
        <path className="folha" d="M0 6C-5 6-7 3-8 0M0 1C4 1 6-1 7-4" />
        {[[-1, -10, 1], [-7, -3, 0.62], [6.5, -6, 0.62]].map(([x, y, size]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
            {around(5).map((angle) => (
              <path key={angle} className="flor-clara" d="M0 0C-4-1.500-3.500-6 0-6.500C3.500-6 4-1.500 0 0Z" transform={`rotate(${angle})`} />
            ))}
            <circle className="ouro" r="1.700" />
          </g>
        ))}
      </>
    ) : (
      <circle className="vazio" cx="-1" cy="-10" r="3.400" />
    )}
  </>
)

const coracao: Drawing = (isOpen) => (
  <>
    {isOpen && <path className="fogo" d="M-5-6C-6-11-2-11-2-15C1-13 1-11 2-14C5-11 5-9 4-6Z" />}
    <path className={isOpen ? 'flor' : 'vazio'} d="M0 13C-8 7-12 3-12-2A6 6 0 0 1 0-5A6 6 0 0 1 12-2C12 3 8 7 0 13Z" />
    {isOpen && <path className="risco-ouro" d="M-9.500 1C-5 4 5 4 9.500 1" />}
  </>
)

const manto: Drawing = (isOpen) => (
  <>
    <path className={isOpen ? 'flor' : 'vazio'} d="M0-9C4-9 5-6 5.500-3L13 13C5 15.500-5 15.500-13 13L-5.500-3C-5-6-4-9 0-9Z" />
    {isOpen && <path className="rosto" d="M0-7A3 3.400 0 0 1 0-.200A3 3.400 0 0 1 0-7Z" />}
    <path className={isOpen ? 'ouro' : 'vazio'} d="M-4-9L-5-15L-2-12.500L0-16L2-12.500L5-15L4-9Z" />
    {isOpen && <path className="risco-ouro" d="M-11 11C-4 13 4 13 11 11" />}
  </>
)

const estrela: Drawing = (isOpen) => (
  <>
    {isOpen && <circle className="brilho" r="14" />}
    <path className={isOpen ? 'ouro' : 'vazio'} d="M0-14L2.600-4.600L10-10L4.600-2.600L14 0L4.600 2.600L10 10L2.600 4.600L0 14L-2.600 4.600L-10 10L-4.600 2.600L-14 0L-4.600-2.600L-10-10L-2.600-4.600Z" />
  </>
)

const medalha: Drawing = (isOpen) => (
  <>
    <circle className={isOpen ? 'ouro' : 'vazio'} cy="-13" r="2.400" />
    <ellipse className={isOpen ? 'flor-clara' : 'vazio'} rx="9.500" ry="11.500" cy="1" />
    <path className={isOpen ? 'risco-fundo' : 'risco'} d="M0-6V8M-4.500-2H4.500M-5 5L-2.500 0L0 5L2.500 0L5 5" />
  </>
)

const raios: Drawing = (isOpen) => (
  <>
    <path className={isOpen ? 'raio-claro' : 'vazio'} d="M-1-12L-13 13H-2Z" />
    <path className={isOpen ? 'flor' : 'vazio'} d="M1-12L13 13H2Z" />
    {isOpen && <circle className="ouro" cy="-12" r="3" />}
  </>
)

const chama: Drawing = (isOpen) => (
  <>
    <path className={isOpen ? 'fogo' : 'vazio'} d="M1-15C2-8 10-5 9 4A9 9 0 0 1-9 4C-9-1-5-3-5-8C-2-7-1-5-1-3C1-6 2-10 1-15Z" />
    {isOpen && <path className="ouro" d="M0-1C1 2 4 4 4 7.500A4 4 0 0 1-4 7.500C-4 5-1 3 0-1Z" />}
  </>
)

const lua: Drawing = (isOpen) => (
  <>
    <path className={isOpen ? 'ouro' : 'vazio'} d="M-13 1A13 13 0 0 0 13 1A15 12 0 0 1-13 1Z" />
    <path className={isOpen ? 'flor' : 'vazio'} d="M0-14L2-8.200L8-8.200L3.200-4.600L5 1.200L0-2.400L-5 1.200L-3.200-4.600L-8-8.200L-2-8.200Z" />
  </>
)

const cruz: Drawing = (isOpen) => (
  <>
    {isOpen && <circle className="brilho" cy="-3" r="13" />}
    <path className={isOpen ? 'ouro' : 'vazio'} d="M-2.500-14H2.500V-7H9V-2H2.500V14H-2.500V-2H-9V-7H-2.500Z" />
  </>
)

const sandalia: Drawing = (isOpen) => (
  <>
    <path className={isOpen ? 'flor' : 'vazio'} d="M-3-15C3-16 6-11 5-4C4 1 5 5 5 9C5 14 1 16-2 15C-6 14-7 10-6 5C-5-1-9-13-3-15Z" />
    <path className={isOpen ? 'risco-ouro' : 'risco'} d="M-6-6C-1-10 3-9 5-6M-6 5C-2 2 2 2 5 5" />
    <path className="risco" d="M5 5C10 6 9 10 12 12M5 5C9 3 11 4 13 2" />
  </>
)

const DRAWINGS: Readonly<Record<SymbolName, Drawing>> = { rosa, lirio, bastao, coracao, manto, estrela, medalha, raios, chama, lua, cruz, sandalia }

interface Props {
  readonly name: SymbolName
  readonly isOpen: boolean
}

export function SymbolShape({ name, isOpen }: Props) {
  return <g className={isOpen ? 'simbolo is-open' : 'simbolo'}>{DRAWINGS[name](isOpen)}</g>
}

export function NovenaSymbol(props: Props) {
  return (
    <svg className="novena-symbol" viewBox="-16 -17 32 34" aria-hidden="true">
      <SymbolShape {...props} />
    </svg>
  )
}
