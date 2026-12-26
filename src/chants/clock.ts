const MINUTE = 60

const counted = (total: number, one: string, many: string) => (total === 0 ? '' : `${total} ${total === 1 ? one : many}`)

export function clockTime(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds))
  return `${Math.floor(whole / MINUTE)}:${String(whole % MINUTE).padStart(2, '0')}`
}

export function spokenTime(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds))
  const parts = [counted(Math.floor(whole / MINUTE), 'minuto', 'minutos'), counted(whole % MINUTE, 'segundo', 'segundos')]
  return parts.filter(Boolean).join(' e ') || '0 segundos'
}
