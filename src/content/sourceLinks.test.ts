import { describe, expect, it } from 'vitest'
import { splitSource } from './sourceLinks'

describe('splitSource', () => {
  it('troca o endereço pelo nome do site', () => {
    const parts = splitSource('Diretório (2001), n. 102. https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html')
    expect(parts).toEqual([
      { kind: 'text', text: 'Diretório (2001), n. 102. ' },
      { kind: 'link', url: 'https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html', label: 'vatican.va' },
    ])
  })

  it('mantém texto sem endereço', () => {
    expect(splitSource('Martirológio Romano, 12 de dezembro')).toEqual([{ kind: 'text', text: 'Martirológio Romano, 12 de dezembro' }])
  })

  it('leva cada número do Catecismo ao parágrafo, e só eles', () => {
    const numbers = (source: string) => splitSource(source).flatMap((part) => (part.kind === 'catecismo' ? part.number : []))
    expect(numbers('Catecismo da Igreja Católica, nn. 1272 (o Batismo), 1382 a 1385; Código de Direito Canônico, cân. 988.')).toEqual([1272, 1382, 1385])
    expect(numbers('Catecismo da Igreja Católica, n. 2691. Mt 6,6, em 1992. https://www.vatican.va/123')).toEqual([2691])
    expect(numbers('Catecismo Romano, 1566. Diretório, n. 102.')).toEqual([])
    expect(splitSource('Catecismo, n. 9999.').map((part) => (part.kind === 'text' ? part.text : '#')).join('')).toBe('Catecismo, n. 9999.')
  })

  it('não engole a pontuação final', () => {
    const parts = splitSource('Ver https://archive.org/details/x.')
    expect(parts[1]).toEqual({ kind: 'link', url: 'https://archive.org/details/x', label: 'archive.org' })
    expect(parts[2]).toEqual({ kind: 'text', text: '.' })
  })
})
