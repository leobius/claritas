import type { HelpLine } from './types'

export const HELP_LINES: readonly HelpLine[] = [
  {
    id: 'cvv',
    nome: 'CVV, Centro de Valorização da Vida',
    telefone: '188',
    horario: 'Todos os dias, 24 horas. Chat em cvv.org.br até a meia-noite',
    paraQue: 'Para conversar quando está pesado demais. É de graça, você não precisa dizer o seu nome, e quem atende guarda segredo.',
    fonte: 'https://cvv.org.br/ligue-188/',
  },
  {
    id: 'pode-falar',
    nome: 'Pode Falar, no WhatsApp',
    telefone: '+55 61 9660-8843',
    horario: 'Segunda a sábado, das 8h às 22h (Brasília), menos em feriados',
    paraQue:
      'Para quem tem de 13 a 24 anos e prefere escrever. É só por mensagem, de graça e sem dizer o seu nome. Um robô responde primeiro: peça para falar com uma pessoa.',
    site: 'https://www.podefalar.org.br/',
    fonte: 'https://www.unicef.org/brazil/comunicados-de-imprensa/ministerio-da-saude-e-unicef-ampliam-atendimento-em-saude-mental-para-adolescentes',
  },
  {
    id: 'disque-100',
    nome: 'Disque Direitos Humanos',
    telefone: '100',
    horario: 'Todos os dias, 24 horas. Para escrever: gov.br/mdh/pt-br/ondh',
    paraQue:
      'Quando alguém machuca, ameaça ou abusa de você ou de outra pessoa. Se o perigo é agora, ligue 190, a polícia. O 100 é de graça, e você não precisa dizer o seu nome.',
    fonte: 'https://www.gov.br/pt-br/servicos/denunciar-violacao-de-direitos-humanos',
  },
  {
    id: 'samu',
    nome: 'SAMU, socorro médico',
    telefone: '192',
    horario: 'Todos os dias, 24 horas',
    paraQue:
      'Quando a vida de alguém corre perigo agora: acidente, intoxicação, falta de ar, convulsão, dor forte no peito. Se ninguém atender, ligue 193, os bombeiros. É de graça.',
    fonte: 'https://www.gov.br/saude/pt-br/composicao/saes/samu-192',
  },
]
