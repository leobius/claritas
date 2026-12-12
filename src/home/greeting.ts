export function greeting(hour: number, name: string): string {
  const base = hour >= 5 && hour < 12 ? 'Bom dia' : hour >= 12 && hour < 18 ? 'Boa tarde' : 'Boa noite'
  return name ? `${base}, ${name}` : base
}
