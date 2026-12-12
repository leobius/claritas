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

  it('não engole a pontuação final', () => {
    const parts = splitSource('Ver https://archive.org/details/x.')
    expect(parts[1]).toEqual({ kind: 'link', url: 'https://archive.org/details/x', label: 'archive.org' })
    expect(parts[2]).toEqual({ kind: 'text', text: '.' })
  })
})
