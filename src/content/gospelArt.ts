import type { LiturgicalDay, Season } from '../liturgy/types'
import { GOSPEL_ART, type GospelPainting } from './art/evangelhos'
import { IMAGES, type ArtImage } from './images'

export const PAINTING_TITLES: Partial<Readonly<Record<GospelPainting, readonly string[]>>> = {
  tempestade: ['Jesus dorme na popa', 'Na mesma barca', 'Até o vento lhe obedece'],
  pesca: ['Pescadores de homens', 'O tempo se cumpriu', 'As redes cheias', 'A rede no mar', 'Águas mais fundas', 'É o Senhor!'],
  montanha: ['As bem-aventuranças', 'Sal e luz', 'Até a menor letra', 'Vai primeiro reconciliar-te', 'Um olhar limpo', 'Que o sim seja sim', 'A outra face', 'Amai os inimigos', 'Eu, porém, vos digo', 'Amai os vossos inimigos', 'Sobre a rocha', 'A casa sobre a rocha', 'Felizes os pobres', 'Sede misericordiosos', 'A árvore e os frutos', 'Pelos frutos', 'A trave no olho', 'A medida que usardes', 'Nem a menor letra', 'Quando vier a chuva', 'Por que dizeis Senhor', 'Os lírios do campo', 'Corações ao alto'],
  prodigo: ['O pai que corre', 'O que estava perdido', 'A dívida perdoada', 'Setenta vezes sete'],
  samaritano: ['O bom samaritano', 'O maior mandamento', 'O primeiro mandamento', 'A mim o fizestes', 'Escuta, Israel', 'Ouve, Israel'],
  chamado: ['Médico dos doentes', 'Olhou e chamou', 'Misericórdia eu quero', 'O chamado de Levi'],
  samaritana: ['Sede de água viva'],
  jairo: ['Talitá cum', 'Talitha kum', 'A menina dorme', 'A orla do manto'],
  criancas: ['Deixai vir as crianças', 'O primeiro será o servo', 'Revelado aos pequeninos'],
  marta: ['Aos pés do Senhor', 'Marta e Maria', 'O perfume de Betânia'],
  pastor: ['O Bom Pastor', 'A porta das ovelhas', 'Ninguém as arrebatará', 'Como ovelhas sem pastor', 'A messe é grande', 'Faltam operários'],
  aguas: ['Senhor, salva-me', 'Sou eu, não temais', 'Coragem, sou eu'],
  semeador: ['Enquanto o homem dorme', 'A terra boa', 'A semente é a Palavra', 'O semeador', 'O joio e o trigo', 'O trigo e o joio', 'O grão de mostarda', 'Mostarda e fermento'],
  luz: ['Uma luz que se mostra', 'Vigiai', 'Na hora que não pensais', 'Vigiai e orai', 'O óleo das lâmpadas', 'As virgens prudentes', 'Pedi e recebereis'],
  angelus: ['Quando rezardes', 'Ensina-nos a rezar', 'Rezar sem desanimar', 'A viúva insistente', 'Onde dois ou três', 'No segredo'],
  cego: ['O cego de Jericó', 'Mestre, que eu veja'],
  'pobre-lazaro': ['Lázaro à porta', 'O pobre Lázaro'],
  viuva: ['As duas moedas'],
  multiplicacao: ['Sete pães', 'Cinco pães e dois peixes', 'Partiu os pães', 'Cinco pães de cevada', 'Um só pão', 'Dai-lhes vós mesmos de comer'],
  chaves: ['Tu és Pedro', 'Quem dizeis que eu sou?'],
  tributo: ['A imagem na moeda'],
  perfume: ['Ela muito amou'],
  'jovem-rico': ['Uma coisa te falta', 'O camelo e a agulha', 'Cem vezes mais'],
  templo: ['Casa de oração'],
  cordeiro: ['O Cordeiro de Deus'],
  cana: ['Eles não têm vinho'],
  nicodemos: ['O vento sopra', 'Deus amou o mundo', 'A coragem de Nicodemos'],
  oracao: ['Uma noite em oração', 'Antes do amanhecer'],
  batista: ['Preparai o caminho', 'Gaudete', 'É preciso que ele cresça', 'Elias já veio'],
  ceia: ['Verdadeira comida', 'O pão vivo', 'O pão da vida', 'O alimento que permanece', 'Que nenhum se perca', 'Era noite', 'Trinta moedas', 'Quem recebe o enviado'],
  despedida: ['Que todos sejam um', 'Palavras de despedida', 'Eu vos chamo amigos', 'Muitas moradas', 'O Defensor virá', 'Guarda-os em teu nome', 'Pai, chegou a hora', 'A minha paz vos dou', 'Faremos nele morada', 'A verdade plena', 'Um pouco de tempo', 'A tristeza em alegria', 'Pedi em meu nome', 'A videira e os ramos', 'Escolhidos do mundo', 'Vós dareis testemunho', 'Guardar a sua palavra'],
  deserto: ['Quarenta dias no deserto'],
  cruz: ['A cruz de cada dia', 'Tome a sua cruz', 'O preço de seguir', 'O cálculo da torre'],
  ecce: ['A Paixão se aproxima', 'Um só pelo povo'],
  noli: ['Chamada pelo nome'],
  caminho: ['No caminho de Emaús'],
  emaus: ['À mesa com o Ressuscitado'],
  antonello: ['A Virgem que espera', 'O rebento de Jessé'],
  pastores: ['Vigília do Natal'],
}

const FEAST_PAINTING: Readonly<Record<string, ArtImage>> = { 'corpus-christi': GOSPEL_ART.ceia }

export function paintingForFeast(id: string): ArtImage | undefined {
  return IMAGES[id] ?? FEAST_PAINTING[id]
}

const TITLE_PAINTING: ReadonlyMap<string, ArtImage> = new Map([
  ...Object.entries(PAINTING_TITLES).flatMap(([id, titles]) => titles.map((title): [string, ArtImage] => [title, GOSPEL_ART[id as GospelPainting]])),
  ['A luz no monte', IMAGES.transfiguracao],
  ['Três tendas', IMAGES.transfiguracao],
  ['O carpinteiro', IMAGES['sao-jose']],
  ['O carpinteiro de Nazaré', IMAGES['sao-jose']],
  ['O filho do carpinteiro', IMAGES['sao-jose']],
  ['O velho Simeão', IMAGES['apresentacao-do-senhor']],
  ['A profetisa Ana', IMAGES['apresentacao-do-senhor']],
  ['Dia de Reis', IMAGES.epifania],
])

const { montanha, pesca, criancas, pastor, marta, cego, angelus, samaritana, deserto, horto, cruz, pedro, veronica, ecce, corrida, noli, caminho, emaus, mulheres, despedida, antonello, batista, pastores, anjo } = GOSPEL_ART

const SEASON_PAINTINGS: Readonly<Record<Season, readonly ArtImage[]>> = {
  advento: [IMAGES.advento, antonello, GOSPEL_ART['sonho-jose'], IMAGES['anunciacao-do-senhor'], batista],
  natal: [IMAGES.natal, pastores, anjo],
  comum: [montanha, cego, pastor, criancas, marta, pesca, samaritana, angelus],
  quaresma: [deserto, horto, cruz, pedro, veronica, ecce],
  triduo: [IMAGES['sexta-feira-santa']],
  pascoa: [corrida, noli, caminho, emaus, mulheres, IMAGES.pascoa, despedida],
}

const DAY_MS = 86_400_000

export function paintingForDay(day: LiturgicalDay, title: string | undefined): ArtImage {
  const own = title ? TITLE_PAINTING.get(title) : undefined
  if (own) return own
  const options = SEASON_PAINTINGS[day.season]
  return options[Math.floor(day.date.getTime() / DAY_MS) % options.length]
}
