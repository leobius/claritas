import type { ReactNode } from 'react'

export function Ribbon({ text }: { text: string }) {
  return (
    <div className="ribbon">
      <svg viewBox="0 0 320 56" preserveAspectRatio="none" aria-hidden="true">
        <path d="M4 30 L40 18 L40 44 L4 50 L18 38 Z" fill="#efe3c6" stroke="#4a3a28" strokeWidth="1.2" />
        <path d="M316 30 L280 18 L280 44 L316 50 L302 38 Z" fill="#efe3c6" stroke="#4a3a28" strokeWidth="1.2" />
        <path d="M40 18 L52 26 L52 50 L40 44 Z" fill="#d9cba8" stroke="#4a3a28" strokeWidth="1" />
        <path d="M280 18 L268 26 L268 50 L280 44 Z" fill="#d9cba8" stroke="#4a3a28" strokeWidth="1" />
        <path d="M40 18 Q160 2 280 18 L280 44 Q160 28 40 44 Z" fill="#f6ecd4" stroke="#4a3a28" strokeWidth="1.4" />
      </svg>
      <span>{text}</span>
    </div>
  )
}

function Flourish({ className }: { className: string }) {
  return (
    <svg className={`flourish ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M4 36 C 4 20, 10 8, 22 6 C 32 4, 36 12, 30 18 C 25 23, 18 18, 22 13 M4 36 C 12 36, 22 32, 24 24 C 26 18, 20 16, 18 20"
        fill="none"
        stroke="#2b2118"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="9" cy="31" r="2" fill="#2b2118" />
    </svg>
  )
}

export function TitleFrame({ children }: { children: ReactNode }) {
  return (
    <div className="title-frame">
      <Flourish className="tl" />
      <Flourish className="tr" />
      <Flourish className="bl" />
      <Flourish className="br" />
      {children}
    </div>
  )
}

export function WaxSeal() {
  const edge = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2
    const r = i % 2 === 0 ? 27 : 24.5
    return `${32 + Math.cos(a) * r},${32 + Math.sin(a) * r}`
  }).join(' ')
  return (
    <svg className="wax-seal" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#a8343a" />
          <stop offset="70%" stopColor="#6e1a20" />
          <stop offset="100%" stopColor="#4a0f14" />
        </radialGradient>
      </defs>
      <polygon points={edge} fill="url(#wax)" />
      <circle cx="32" cy="32" r="17" fill="none" stroke="#4a0f14" strokeWidth="1.6" opacity="0.8" />
      <path d="M29.5 21 h5 v8.5 h8.5 v5 h-8.5 v10.5 h-5 v-10.5 h-8.5 v-5 h8.5 z" fill="#4a0f14" opacity="0.85" />
      <ellipse cx="25" cy="22" rx="6" ry="3" fill="#fff" opacity="0.12" transform="rotate(-30 25 22)" />
    </svg>
  )
}
