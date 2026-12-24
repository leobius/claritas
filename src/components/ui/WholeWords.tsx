/** Mantém "Quinta-feira" numa linha só: sem isto, o título pode quebrar no hífen. */
export function WholeWords({ text }: { readonly text: string }) {
  return text.split(/(\s+)/).map((part, index) => (part.includes('-') ? <span key={index} className="whole-word">{part}</span> : part))
}
