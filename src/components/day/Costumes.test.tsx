import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Costumes, LiveToday } from './Costumes'

describe('costumes do dia', () => {
  it('mostra o texto, a fonte e a marca de lenda', () => {
    const html = renderToStaticMarkup(
      <Costumes costumes={[{ texto: 'Cantar as Mañanitas', fonte: 'Costume mexicano', lenda: true }, { texto: 'Levar rosas', fonte: 'Nican Mopohua' }]} />,
    )
    expect(html).toContain('Costumes tradicionais')
    expect(html).toContain('Fonte:')
    expect(html).toContain('<cite>Nican Mopohua</cite>')
    expect(html.match(/Lenda piedosa/g)).toHaveLength(1)
  })

  it('mostra o nome do site no lugar do endereço longo', () => {
    const html = renderToStaticMarkup(<Costumes costumes={[{ texto: 'Bênção', fonte: 'Diretório, n. 102. https://www.vatican.va/roman_curia/doc.html' }]} />)
    expect(html).toContain('>vatican.va</a>')
    expect(html).toContain('href="https://www.vatican.va/roman_curia/doc.html"')
  })

  it('não mostra nada sem costumes nem sugestão', () => {
    expect(renderToStaticMarkup(<Costumes costumes={[]} />)).toBe('')
    expect(renderToStaticMarkup(<LiveToday />)).toBe('')
  })

  it('marca a sugestão como da Claritas', () => {
    expect(renderToStaticMarkup(<LiveToday text="Visitar alguém" />)).toContain('Sugestão da Claritas')
  })
})
