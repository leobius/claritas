export interface CatechismUnit {
  readonly from: number
  readonly to: number
  readonly title: string
  readonly line: string
}

export interface UnitGroup {
  readonly title: string
  readonly units: readonly CatechismUnit[]
}

export type PartId = 'credo' | 'sacramentos' | 'vida' | 'oracao'

export interface CatechismPart {
  readonly id: PartId
  readonly label: string
  readonly title: string
  readonly groups: readonly UnitGroup[]
}

export const LAST_PARAGRAPH = 2865

type Row = readonly [from: number, title: string, line: string]

interface Draft {
  readonly id: PartId
  readonly label: string
  readonly title: string
  readonly groups: readonly (readonly [title: string, rows: readonly Row[]])[]
}

const DRAFTS: readonly Draft[] = [
  {
    id: 'credo',
    label: 'Crer',
    title: 'A fé da Igreja',
    groups: [
      ['Antes do Credo', [
        [1, 'O que é este livro', 'Para que serve o Catecismo e como ler.'],
        [26, 'O desejo de Deus', 'Por que o coração procura Deus, e como dá para conhecê-lo.'],
        [50, 'Deus se dá a conhecer', 'De Noé e Abraão até Jesus, a história de Deus com a gente.'],
        [74, 'A Tradição da Igreja', 'Como a fé dos apóstolos chegou até nós.'],
        [101, 'A Bíblia', 'Quem escreveu, quais livros tem e como a Igreja lê.'],
        [142, 'Eu creio', 'O que é ter fé, e o que ela tem a ver com a razão.'],
        [166, 'Nós cremos', 'Por que ninguém crê sozinho.'],
        [185, 'Os símbolos da fé', 'O que é um Credo, e por que há mais de um.'],
      ]],
      ['Creio em Deus Pai', [
        [198, 'Um só Deus', 'O nome que Deus revelou a Moisés, e o que muda crer nele.'],
        [232, 'A Santíssima Trindade', 'Pai, Filho e Espírito Santo: um só Deus em três pessoas.'],
        [268, 'Deus todo-poderoso', 'Se Deus pode tudo, por que às vezes parece não agir?'],
        [279, 'A criação', 'De onde viemos, para onde vamos e por que existe o mal.'],
        [325, 'Os anjos e o mundo', 'Quem são os anjos, e o valor de cada criatura.'],
        [355, 'O ser humano', 'Corpo e alma, homem e mulher, à imagem de Deus.'],
        [385, 'A queda', 'O pecado original e a promessa de um Salvador.'],
      ]],
      ['Creio em Jesus Cristo', [
        [422, 'A Boa-Nova', 'Quem é Jesus, no centro de tudo o que a Igreja ensina.'],
        [430, 'Os nomes de Jesus', 'O que querem dizer Jesus, Cristo, Filho de Deus e Senhor.'],
        [456, 'Deus se fez homem', 'Por que ele veio, e como é Deus e homem de verdade.'],
        [484, 'Nascido da Virgem Maria', 'A Imaculada Conceição, a Mãe de Deus, sempre Virgem.'],
        [512, 'A vida de Jesus', 'Do Natal à entrada em Jerusalém, passando por Nazaré.'],
        [571, 'Jesus e o povo de Israel', 'A Lei, o Templo e a fé em um só Deus.'],
        [595, 'Morto na cruz', 'O processo de Jesus, e por que ele deu a vida por nós.'],
        [624, 'Sepultado', 'O corpo de Cristo no sepulcro.'],
        [631, 'Desceu à mansão dos mortos', 'O que Jesus foi fazer entre os mortos.'],
        [638, 'Ressuscitou', 'O túmulo vazio, as aparições e o que isso muda.'],
        [659, 'Subiu aos céus', 'O que a Ascensão quer dizer.'],
        [668, 'Há de vir', 'A volta de Cristo e o julgamento.'],
      ]],
      ['O Espírito Santo e a Igreja', [
        [683, 'Creio no Espírito Santo', 'Quem nos faz dizer que Jesus é o Senhor.'],
        [687, 'O Espírito Santo', 'Os nomes, os símbolos e o que ele faz.'],
        [748, 'O que é a Igreja', 'De onde ela vem e para que existe.'],
        [781, 'Povo de Deus, Corpo de Cristo', 'O lugar de cada um na Igreja.'],
        [811, 'Una, santa, católica e apostólica', 'O que se afirma da Igreja no Credo.'],
        [871, 'Papa, bispos, leigos e religiosos', 'Quem faz o quê na Igreja.'],
        [946, 'A comunhão dos santos', 'O que nos une a quem já morreu.'],
        [963, 'Maria, Mãe da Igreja', 'O lugar de Nossa Senhora, e por que se reza com ela.'],
      ]],
      ['O perdão e a vida eterna', [
        [976, 'O perdão dos pecados', 'De onde a Igreja recebeu o poder de perdoar.'],
        [988, 'A ressurreição da carne', 'O que acontece com o corpo, e o que é a morte.'],
        [1020, 'Céu, purgatório e inferno', 'O que a Igreja espera depois da morte.'],
        [1061, 'Amém', 'O que se diz com a última palavra do Credo.'],
      ]],
    ],
  },
  {
    id: 'sacramentos',
    label: 'Celebrar',
    title: 'A liturgia e os sacramentos',
    groups: [
      ['A liturgia', [
        [1066, 'O que é liturgia', 'O sentido da palavra, e por que a Igreja celebra.'],
        [1076, 'Deus age na liturgia', 'O Pai, o Filho e o Espírito Santo em cada celebração.'],
        [1113, 'O que é um sacramento', 'Por que são sete, e o que fazem em nós.'],
        [1135, 'Quem, como, quando e onde', 'Os sinais, o canto, as imagens, o Domingo e o ano da Igreja.'],
        [1200, 'Um só mistério, muitos ritos', 'Por que há jeitos diferentes de celebrar.'],
      ]],
      ['Começar a vida cristã', [
        [1210, 'O Batismo', 'O que ele faz, quem pode receber e por que se batizam crianças.'],
        [1285, 'A Crisma', 'O que o óleo e a mão do bispo querem dizer.'],
        [1322, 'A Eucaristia', 'A Missa parte por parte, a presença de Jesus e a comunhão.'],
      ]],
      ['Curar', [
        [1420, 'A Confissão', 'Por que contar ao padre, como se faz e o que são indulgências.'],
        [1499, 'A Unção dos Enfermos', 'O sacramento de quem está doente.'],
      ]],
      ['Servir', [
        [1533, 'O sacramento da Ordem', 'Bispos, padres e diáconos.'],
        [1601, 'O Matrimônio', 'O amor dos esposos, o sim, os filhos e a casa.'],
      ]],
      ['Outras celebrações', [
        [1667, 'Bênçãos e outros sacramentais', 'Água benta, medalhas, procissões e a fé do povo.'],
        [1680, 'O funeral cristão', 'Como a Igreja se despede de quem morreu.'],
      ]],
    ],
  },
  {
    id: 'vida',
    label: 'Viver',
    title: 'A vida em Cristo',
    groups: [
      ['Ser livre e escolher o bem', [
        [1691, 'Viver como cristão', 'De onde vem a força para viver assim.'],
        [1699, 'Imagem de Deus', 'De onde vem a dignidade de cada pessoa.'],
        [1716, 'A felicidade', 'As bem-aventuranças e o desejo de ser feliz.'],
        [1730, 'A liberdade', 'O que é ser livre, e quando a culpa diminui.'],
        [1749, 'O certo e o errado', 'O que torna um ato bom ou mau.'],
        [1762, 'Os sentimentos', 'Sentir não é pecado: o que fazer com o que se sente.'],
        [1776, 'A consciência', 'A voz de dentro, como se forma e quando se engana.'],
        [1803, 'As virtudes', 'Da coragem à caridade, o bem que vira hábito.'],
        [1846, 'O pecado', 'O que é, o que o faz mortal ou venial, e a misericórdia.'],
      ]],
      ['Viver com os outros', [
        [1877, 'A pessoa e a sociedade', 'Por que ninguém vive só para si.'],
        [1897, 'Autoridade e bem comum', 'Quando obedecer, e o papel de cada um.'],
        [1928, 'A justiça social', 'A igual dignidade de todos e a solidariedade.'],
      ]],
      ['A lei e a graça', [
        [1949, 'A lei de Deus', 'Da lei escrita no coração à lei do Evangelho.'],
        [1987, 'A graça', 'O presente que Deus dá, e o chamado a ser santo.'],
        [2030, 'A Igreja, mãe e mestra', 'Os mandamentos da Igreja: Missa, Confissão, jejum.'],
      ]],
      ['Os mandamentos: amar a Deus', [
        [2052, 'Os dez mandamentos', 'De onde vêm, e por que ainda valem.'],
        [2083, '1º. Amar a Deus sobre todas as coisas', 'A fé, a adoração, a superstição e os horóscopos.'],
        [2142, '2º. Não tomar seu santo nome em vão', 'O respeito pelo nome de Deus, e o nome que você recebeu.'],
        [2168, '3º. Guardar domingos e festas', 'Por que ir à Missa, e por que descansar.'],
      ]],
      ['Os mandamentos: amar o próximo', [
        [2196, '4º. Honrar pai e mãe', 'Filhos, pais, família e autoridades.'],
        [2258, '5º. Não matar', 'O valor da vida, a saúde, o respeito e a paz.'],
        [2331, '6º. Não pecar contra a castidade', 'O corpo, a amizade, o noivado e o casamento.'],
        [2401, '7º. Não furtar', 'O que é dos outros, o trabalho, os pobres e a natureza.'],
        [2464, '8º. Não levantar falso testemunho', 'A verdade, a mentira, a fofoca e os meios de comunicação.'],
        [2514, '9º. Não desejar a mulher do próximo', 'A pureza do coração e o pudor.'],
        [2534, '10º. Não cobiçar as coisas alheias', 'A inveja, a ganância e o coração livre.'],
      ]],
    ],
  },
  {
    id: 'oracao',
    label: 'Rezar',
    title: 'A oração cristã',
    groups: [
      ['Quem ensinou a rezar', [
        [2558, 'O que é rezar', 'Um dom, uma aliança, um impulso do coração.'],
        [2566, 'De Abraão aos Salmos', 'Como rezavam os amigos de Deus antes de Jesus.'],
        [2598, 'Jesus e Maria rezam', 'O que os dois ensinam quando rezam.'],
        [2623, 'A oração da Igreja', 'Bendizer, pedir, interceder, agradecer e louvar.'],
      ]],
      ['Como rezar', [
        [2650, 'As fontes da oração', 'A Palavra de Deus, a liturgia e o dia de hoje.'],
        [2663, 'A quem se reza', 'Ao Pai, a Jesus, ao Espírito Santo, com Maria.'],
        [2683, 'Com quem e onde rezar', 'Os santos, a família e os lugares bons para rezar.'],
        [2697, 'Três jeitos de rezar', 'Com a voz, com o pensamento e em silêncio.'],
        [2725, 'Quando é difícil rezar', 'A distração, a secura, e quando parece que Deus não ouve.'],
      ]],
      ['O Pai-Nosso', [
        [2759, 'A oração do Senhor', 'De onde vem o Pai-Nosso e por que ele resume o Evangelho.'],
        [2777, 'Pai nosso, que estais nos céus', 'O que muda chamar Deus de Pai.'],
        [2803, 'Os sete pedidos', 'O que se pede em cada frase, até o Amém.'],
      ]],
    ],
  },
]

const STARTS = DRAFTS.flatMap(({ groups }) => groups.flatMap(([, rows]) => rows.map(([from]) => from)))

function unitOfRow([from, title, line]: Row): CatechismUnit {
  const next = STARTS[STARTS.indexOf(from) + 1]
  return { from, to: next ? next - 1 : LAST_PARAGRAPH, title, line }
}

export const PARTS: readonly CatechismPart[] = DRAFTS.map(({ groups, ...part }) => ({ ...part, groups: groups.map(([title, rows]) => ({ title, units: rows.map(unitOfRow) })) }))

export const UNITS: readonly CatechismUnit[] = PARTS.flatMap(({ groups }) => groups.flatMap(({ units }) => units))

export function paragraphOf(id: string): number | undefined {
  const number = /^\d{1,4}$/.test(id) ? Number(id) : 0
  return number >= 1 && number <= LAST_PARAGRAPH ? number : undefined
}

export function unitOf(paragraph: number): CatechismUnit {
  return UNITS.findLast(({ from }) => from <= paragraph) ?? UNITS[0]
}

export function partOf(paragraph: number): CatechismPart {
  return PARTS.findLast(({ groups }) => groups[0].units[0].from <= paragraph) ?? PARTS[0]
}
