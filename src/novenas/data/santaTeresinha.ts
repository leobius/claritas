import { NOVENA_ART } from '../art'
import type { Novena } from '../types'

export const NOVENA_SANTA_TERESINHA: Novena = {
  id: 'novena-santa-teresinha',
  titulo: 'Novena das Rosas, de Santa Teresinha',
  santos: ['santa-teresinha'],
  dias: 9,
  cor: '#b3475a',
  simbolo: 'rosa',
  gancho: 'Vinte e quatro Glórias por dia, um para cada ano que ela viveu.',
  resumo: 'A novena da chuva de rosas: um agradecimento à Santíssima Trindade e 24 Glórias, um para cada ano da vida de Santa Teresinha.',
  epoca: { tipo: 'fixa', inicio: '09-22', festa: '10-01' },
  quando: 'De 22 a 30 de setembro, antes da festa. Muita gente a reza do dia 9 ao dia 17 de qualquer mês, junto com quem reza nesses mesmos dias.',
  motivo: 'Costume tradicional: a novena dos 24 Glórias, espalhada a partir de 1925. Receber uma rosa é um costume querido de quem reza, não uma promessa da Igreja.',
  historia: [
    { quando: '9 de junho de 1897', texto: 'Doente no Carmelo de Lisieux, na França, aos 24 anos, Teresinha diz como será depois da sua morte: "Será como uma chuva de rosas."' },
    { quando: '17 de maio de 1925', texto: 'O Papa Pio XI a declara santa, 28 anos depois da morte.' },
    { quando: '3 de dezembro de 1925', texto: 'Um jesuíta, o padre Putigan, começa a novena: 24 Glórias por dia, um para cada ano da vida dela. Conta-se que no terceiro dia ele ganhou uma rosa vermelha.' },
    { quando: '24 de dezembro de 1925', texto: 'Ele faz outra novena e, conta-se, recebe a rosa branca que pediu. Passa a espalhar a oração, para que muitos a rezem juntos do dia 9 ao 17 de cada mês.' },
    { quando: '18 de novembro de 1928', texto: 'A novena já circula no Brasil: o jornal católico "Pão de Santo Antonio", de Diamantina, em Minas Gerais, publica a oração e a história.' },
  ],
  sinal: {
    titulo: 'A chuva de rosas',
    texto: 'Já muito doente, Teresinha disse que depois da sua morte seria "como uma chuva de rosas". Dias antes de morrer, ganhou uma rosa e a desfolhou sobre o crucifixo, pétala por pétala.',
  },
  imagens: NOVENA_ART['novena-santa-teresinha'],
  passos: [
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
    { tipo: 'pedido', texto: 'Pense na graça que você vem pedir.' },
    {
      tipo: 'oracao',
      titulo: 'À Santíssima Trindade',
      texto: [
        'Santíssima Trindade, Pai, Filho e Espírito Santo, eu Vos agradeço todos os favores, todas as graças com que enriquecestes a alma de Vossa serva Teresa do Menino Jesus durante os 24 anos que passou na Terra.',
        'Pelos méritos de tão querida santinha, concedei-me a graça que ardentemente Vos peço, se for conforme a Vossa Santíssima vontade e para salvação de minha alma.',
      ],
      arte: 'cena',
    },
    { tipo: 'conhecida', oracao: 'gloria-ao-pai', vezes: 24, entre: 'Santa Teresinha do Menino Jesus, rogai por nós.', arte: 'simbolo' },
    { tipo: 'conhecida', oracao: 'pai-nosso' },
    { tipo: 'conhecida', oracao: 'ave-maria' },
    { tipo: 'conhecida', oracao: 'sinal-da-cruz' },
  ],
  fontes: [
    'Oração sem autor conhecido. A versão mais antiga encontrada em português está no jornal Pão de Santo Antonio, Diamantina, 18 de novembro de 1928 (archive.org).',
    'O texto é o que se reza hoje no Brasil, com o Pai-Nosso e a Ave-Maria no fim, que não estão no de 1928. Uma frase que promete ganhar uma rosa como sinal ficou de fora: ela não existe no texto de 1928.',
  ],
}
