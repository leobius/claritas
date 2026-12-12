import { type MonthTraditions, cascudo, diretorio, ritual } from './fontes'
import { guerangerPentecostes5, martirologio } from './fontes-ago-nov'

export const SETEMBRO: MonthTraditions = {
  celebracoes: {
    'natividade-de-nossa-senhora': [
      {
        texto:
          'O Ritual Romano traz uma bênção das sementes e das plantações para a festa da Natividade de Nossa Senhora. Lembrando que Deus mandou a Israel oferecer aos sacerdotes as primícias dos frutos, pede-se que o granizo e as enchentes não destruam a lavoura e que ela chegue à plena maturidade, para proveito das almas e dos corpos.',
        fonte: ritual('Benedictio seminum et segetum in Festo Nativitatis B. Mariae V.', '444-445'),
      },
    ],
    'exaltacao-da-santa-cruz': [
      {
        texto:
          'O Martirológio Romano anuncia neste dia a Exaltação da Santa Cruz, recordando quando o imperador Heráclio, depois de vencer o rei Cosroes, a trouxe de volta da Pérsia para Jerusalém.',
        fonte: martirologio('14 de setembro', '282'),
      },
    ],
    'nossa-senhora-das-dores': [
      {
        texto:
          'A devoção às Sete Dores de Maria foi propagada pela Ordem dos Servos de Maria, nascida no monte Senário, e dela passou a toda a Igreja. As sete dores são a profecia de Simeão, a fuga para o Egito, a perda do Menino em Jerusalém, o caminho da cruz, a crucifixão, a descida da cruz e a sepultura de Jesus.',
        fonte: guerangerPentecostes5('209-210'),
      },
      {
        texto:
          'Esta segunda festa das Dores, além da que precede a Semana Santa, foi instituída por Pio VII em 1814, que a dedicou a Nossa Senhora em ação de graças pelo fim dos cinco anos de cativeiro do Papa, de 1809 a 1814.',
        fonte: guerangerPentecostes5('209'),
      },
    ],
    arcanjos: [
      {
        texto:
          'Na tradição popular, São Miguel é quem sustenta a balança em que se pesam as almas: numa concha as obras boas, na outra as más. Por isso é invocado nas orações para guardar e livrar a alma das garras do demônio nos últimos momentos da vida.',
        fonte: cascudo('Miguel', '492-493'),
      },
      {
        texto:
          'Os santos anjos foram tomados como padroeiros de cidades e corporações, e em sua honra nasceram grandes santuários, como o Monte Saint-Michel, na Normandia, San Michele della Chiusa, no Piemonte, e São Miguel do monte Gargano, na Apúlia.',
        fonte: diretorio('216'),
      },
      {
        texto:
          'No século VI, a dedicação das igrejas de São Miguel no monte Gargano e no Circo de Roma deu fama a este dia, que Roma já consagrava havia muito tempo à memória de todos os espíritos celestes.',
        fonte: guerangerPentecostes5('277'),
      },
    ],
  },
  dias: {},
}
