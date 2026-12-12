const GUERANGER_PENTECOSTES =
  'Dom Prosper Guéranger e Dom Lucien Fromage, O Ano Litúrgico (The Liturgical Year, trad. inglesa das Beneditinas de Stanbrook), Time after Pentecost'

export const guerangerPentecostes4 = (paginas: string): string =>
  `${GUERANGER_PENTECOSTES}, vol. IV, Londres, Burns & Oates / Dublin, James Duffy, 1901, p. ${paginas}. https://archive.org/details/V13TheLiturgicalYear`

export const guerangerPentecostes5 = (paginas: string): string =>
  `${GUERANGER_PENTECOSTES}, vol. V, Londres, Burns & Oates, 1910, p. ${paginas}. https://archive.org/details/V14TheLiturgicalYear`

export const guerangerPentecostes6 = (paginas: string): string =>
  `${GUERANGER_PENTECOSTES}, vol. VI, 3.ª ed., Londres, Burns & Oates, 1903, p. ${paginas}. https://archive.org/details/V15TheLiturgicalYear`

export const martirologio = (dia: string, paginas: string): string =>
  `The Roman Martyrology, tradução inglesa da edição romana de 1914, Baltimore, John Murphy, 1916, ${dia}, p. ${paginas}. https://archive.org/details/romanmartyrology00cathuoft`

export const enchiridion = (concessao: string): string =>
  `Penitenciaria Apostólica, Enchiridion Indulgentiarum, 4.ª ed., 1999, concessão ${concessao}. https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html`

export const quasPrimas = (numeros: string): string =>
  `Pio XI, Carta encíclica Quas primas (11 de dezembro de 1925), n. ${numeros}. https://www.vatican.va/content/pius-xi/en/encyclicals/documents/hf_p-xi_enc_11121925_quas-primas.html`
