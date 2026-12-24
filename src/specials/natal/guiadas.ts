import type { GuidedPrayer } from '../../prayers/data/guiadas'
import { BENCAO_DA_CEIA, LUCAS_2, ORACAO_DO_MENINO, ORACAO_PELOS_AUSENTES } from './textos'

const FONTE_DA_CEIA =
  'Diretório sobre a piedade popular e a liturgia (2001), n. 109, que propõe para esta noite a leitura do nascimento segundo São Lucas, cânticos, preces e a bênção da mesa em família; Catecismo da Igreja Católica, n. 1669 (os leigos podem presidir algumas bênçãos). As orações foram escritas para o app.'

const CEIA: GuidedPrayer = {
  id: 'ceia-de-natal',
  titulo: 'A ceia de Natal',
  resumo: 'Para rezar em família antes de servir. Quem conduz lê em voz alta.',
  naMesa: true,
  passos: [
    {
      titulo: 'Reunir todo mundo',
      instrucao: 'Desligue a televisão, acenda uma vela e chame todos para perto do presépio ou da mesa. De pé, façam juntos o sinal da cruz, devagar.',
      quem: 'Todos juntos',
      oracao: 'Em nome do Pai, e do Filho e do Espírito Santo. Amém.',
    },
    {
      titulo: 'Ouvir o que aconteceu',
      instrucao: 'Alguém lê o Evangelho em voz alta. Pode ser um avô, uma criança que já sabe ler, ou um pouco cada um.',
      quem: 'Quem lê',
      leitura: LUCAS_2,
    },
    {
      titulo: 'O Menino chega',
      instrucao: 'O mais novo da casa coloca o Menino Jesus na manjedoura. Se não houver presépio, coloquem neste aqui. Depois, um instante em silêncio.',
      momento: 'menino',
      quem: 'Quem conduz',
      oracao: ORACAO_DO_MENINO,
    },
    {
      titulo: 'Agradecer',
      instrucao: 'Cada um diz uma coisa boa deste ano, com poucas palavras. Ninguém é obrigado: quem não quiser falar agradece em silêncio. Depois de cada um, todos respondem.',
      quem: 'Todos respondem',
      oracao: 'Obrigado, Senhor!',
    },
    {
      titulo: 'Lembrar quem não está',
      instrucao: 'Digam o nome de quem está longe, de quem está doente e de quem já morreu. Lembrem também de quem não tem ceia nem casa nesta noite.',
      quem: 'Quem conduz',
      oracao: ORACAO_PELOS_AUSENTES,
    },
    {
      titulo: 'Rezar como Jesus ensinou',
      instrucao: 'De mãos juntas, rezem todos o Pai-Nosso.',
      quem: 'Todos juntos',
      prayerId: 'pai-nosso',
    },
    {
      titulo: 'Abençoar a mesa',
      instrucao: 'Quem conduz reza a bênção. No fim, todos fazem o sinal da cruz.',
      quem: 'Quem conduz',
      oracao: BENCAO_DA_CEIA,
    },
    {
      titulo: 'Cantar e se abraçar',
      instrucao: 'Cantem "Noite feliz" e desejem uns aos outros um santo Natal. Agora é hora da ceia!',
      momento: 'canto',
      quem: 'Todos cantam',
    },
  ],
  fonte: FONTE_DA_CEIA,
}

const CEIA_CURTA: GuidedPrayer = {
  id: 'ceia-curta',
  titulo: 'A ceia em dois minutos',
  resumo: 'Para quando a família não tem o costume de rezar. Curta, simples e inteira.',
  naMesa: true,
  passos: [
    {
      titulo: 'Chamar com leveza',
      instrucao: 'Diga algo como: "Antes de comer, posso fazer uma oração rápida?". Quase ninguém diz não. Comece pelo sinal da cruz.',
      quem: 'Todos juntos',
      oracao: 'Em nome do Pai, e do Filho e do Espírito Santo. Amém.',
    },
    {
      titulo: 'Dizer por que estamos aqui',
      instrucao: 'Leia só este trecho, sem pressa. Depois, o mais novo coloca o Menino na manjedoura: a do presépio ou esta aqui.',
      momento: 'menino',
      quem: 'Quem lê',
      leitura: [LUCAS_2[2]],
    },
    {
      titulo: 'Rezar juntos',
      instrucao: 'O Pai-Nosso quase todo mundo sabe. Rezem em voz alta.',
      quem: 'Todos juntos',
      prayerId: 'pai-nosso',
    },
    {
      titulo: 'Abençoar a mesa',
      instrucao: 'Termine com a bênção e o sinal da cruz. Pronto: feliz Natal, e bom apetite!',
      quem: 'Quem conduz',
      oracao: BENCAO_DA_CEIA,
    },
  ],
  fonte: FONTE_DA_CEIA,
}

const VIRADA: GuidedPrayer = {
  id: 'virada-do-ano',
  titulo: 'A virada com Deus',
  resumo: 'Comece uns quinze minutos antes da meia-noite, sozinho ou com quem estiver com você.',
  passos: [
    {
      titulo: 'Parar um pouco',
      instrucao: 'Afaste-se do barulho por alguns minutos. Pode ser no quarto, na varanda ou num canto da sala. Faça o sinal da cruz.',
      oracao: 'Senhor, o tempo é vosso. Obrigado por estar aqui, no fim deste ano, diante de vós.',
      voz: 'ele',
    },
    {
      titulo: 'Agradecer o ano',
      instrucao: 'Passe pelos meses, um a um, de janeiro a dezembro. Procure uma graça em cada um, mesmo pequena, mesmo num mês difícil.',
      oracao: 'Por tudo o que me destes neste ano, pelo que entendi e pelo que ainda não entendo, eu vos dou graças, Senhor.',
      voz: 'ele',
    },
    {
      titulo: 'Pedir perdão',
      instrucao: 'Entregue a Deus o que não foi bom, sem se maltratar. Depois reze o ato de contrição.',
      prayerId: 'ato-de-contricao',
    },
    {
      titulo: 'O hino de fim de ano',
      instrucao: 'A Igreja canta o Te Deum no último dia do ano, em ação de graças. Se houver mais gente, revezem os versos.',
      prayerId: 'te-deum',
    },
    {
      titulo: 'Meia-noite: a primeira palavra',
      instrucao: 'O dia 1.º de janeiro é da Mãe de Deus. Que a primeira palavra do seu ano seja para ela.',
      prayerId: 'ave-maria',
    },
    {
      titulo: 'Abençoar quem você ama',
      instrucao: 'Pais e avós podem traçar uma pequena cruz na testa dos filhos e netos. Entre amigos, basta um abraço e estas palavras.',
      oracao: 'Deus te abençoe e te guarde neste ano que começa.',
    },
    {
      titulo: 'Entregar o ano novo',
      instrucao: 'Peça ao Espírito Santo que conduza os próximos meses. É costume antigo cantar o Veni Creator no primeiro dia do ano.',
      prayerId: 'veni-creator',
    },
  ],
  fonte:
    'Diretório sobre a piedade popular e a liturgia (2001), n. 114 (gratidão, arrependimento e Te Deum em 31 de dezembro) e n. 116 (Veni Creator em 1.º de janeiro); Catecismo da Igreja Católica, n. 1669. As orações curtas foram escritas para o app.',
}

export const GUIADAS_DO_NATAL: readonly GuidedPrayer[] = [CEIA, CEIA_CURTA, VIRADA]
