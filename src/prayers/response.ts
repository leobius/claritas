const RESPONSES = /(rogai por nós|tende piedade de nós|ora pro nobis|miserere nobis)\.$/
const HARD_SPACE = '\u00a0'

export function wholeResponse(line: string): string {
  return line.replace(RESPONSES, (response) => response.replaceAll(' ', HARD_SPACE))
}
