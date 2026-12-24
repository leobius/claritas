import type { LiturgicalDay, Season } from '../liturgy/types'
import { GOSPEL_ART, type GospelPainting } from './art/evangelhos'
import { IMAGES, type ArtImage } from './images'

export const PAINTING_TITLES: Partial<Readonly<Record<GospelPainting, readonly string[]>>> = {
  tempestade: ['Jesus dorme na popa', 'Na mesma barca', 'Até o vento lhe obedece'],
  pesca: ['Pescadores de homens', 'O tempo se cumpriu', 'As redes cheias', 'A rede no mar', 'Águas mais fundas', 'É o Senhor!'],
  montanha: ['As bem-aventuranças', 'Sal e luz', 'Até a menor letra', 'Vai primeiro reconciliar-te', 'Um olhar limpo', 'Que o sim seja sim', 'A outra face', 'Amai os inimigos', 'Eu, porém, vos digo', 'Amai os vossos inimigos', 'Sobre a rocha', 'A casa sobre a rocha', 'Felizes os pobres', 'Sede misericordiosos', 'A árvore e os frutos', 'Pelos frutos', 'A trave no olho', 'A medida que usardes', 'Nem a menor letra', 'Quando vier a chuva', 'Por que dizeis Senhor', 'Os lírios do campo', 'Corações ao alto', 'Deixa a tua oferta', 'A luz na Galileia'],
  prodigo: ['O pai que corre', 'O que estava perdido', 'A dívida perdoada', 'Setenta vezes sete'],
  samaritano: ['O bom samaritano', 'O maior mandamento', 'O primeiro mandamento', 'A mim o fizestes', 'Escuta, Israel', 'Ouve, Israel'],
  chamado: ['Médico dos doentes', 'Olhou e chamou', 'Misericórdia eu quero', 'O chamado de Levi'],
  samaritana: ['Sede de água viva'],
  jairo: ['Talitá cum', 'Talitha kum', 'A menina dorme', 'A orla do manto'],
  criancas: ['Deixai vir as crianças', 'O primeiro será o servo', 'Revelado aos pequeninos'],
  marta: ['Aos pés do Senhor', 'Marta e Maria', 'O perfume de Betânia'],
  pastor: ['O Bom Pastor', 'A porta das ovelhas', 'Como ovelhas sem pastor', 'A messe é grande', 'Faltam operários'],
  aguas: ['Senhor, salva-me', 'Sou eu, não temais', 'Coragem, sou eu'],
  semeador: ['Enquanto o homem dorme', 'A terra boa', 'A semente é a Palavra', 'O semeador', 'O joio e o trigo', 'O trigo e o joio', 'O grão de mostarda', 'Mostarda e fermento'],
  luz: ['Uma luz que se mostra', 'Vigiai', 'Na hora que não pensais', 'Vigiai e orai', 'Pedi e recebereis'],
  angelus: ['Rezar sem desanimar', 'A viúva insistente', 'Onde dois ou três', 'No segredo'],
  cego: ['O cego de Jericó', 'Mestre, que eu veja'],
  'pobre-lazaro': ['Lázaro à porta', 'O pobre Lázaro'],
  viuva: ['As duas moedas'],
  multiplicacao: ['Sete pães', 'Cinco pães e dois peixes', 'Partiu os pães', 'Cinco pães de cevada', 'Um só pão', 'Dai-lhes vós mesmos de comer', 'O banquete no monte', 'Que nenhum se perca'],
  chaves: ['Tu és Pedro', 'Quem dizeis que eu sou?'],
  tributo: ['A imagem na moeda'],
  perfume: ['Ela muito amou'],
  'jovem-rico': ['Uma coisa te falta', 'O camelo e a agulha', 'Cem vezes mais'],
  templo: ['Casa de oração'],
  cordeiro: ['O Cordeiro de Deus'],
  cana: ['Eles não têm vinho', 'Vinho novo', 'Os amigos do noivo', 'O que Deus uniu', 'Uma só carne'],
  nicodemos: ['O vento sopra', 'Deus amou o mundo', 'A coragem de Nicodemos', 'Domingo Laetare'],
  oracao: ['Uma noite em oração', 'Antes do amanhecer'],
  batista: ['Preparai o caminho', 'Gaudete', 'É preciso que ele cresça', 'Elias já veio', 'Que procurais?', 'Vinde e vede', 'Aquele que vem do alto', 'Rorate caeli', 'Amor eterno', 'Tocamos flauta'],
  ceia: ['Verdadeira comida', 'O pão da vida', 'O discípulo amado'],
  despedida: ['Que todos sejam um', 'Palavras de despedida', 'Guarda-os em teu nome', 'Pai, chegou a hora'],
  deserto: ['Quarenta dias no deserto', 'Quando o noivo for tirado'],
  cruz: ['A cruz de cada dia', 'Tome a sua cruz', 'O preço de seguir', 'O cálculo da torre', 'Beber do cálice', 'Para servir', 'Tinham medo de perguntar'],
  ecce: ['A Paixão se aproxima'],
  noli: ['Chamada pelo nome', 'Ide pelo mundo inteiro'],
  caminho: ['No caminho de Emaús'],
  emaus: ['À mesa com o Ressuscitado', 'A paz esteja convosco'],
  antonello: ['A Virgem que espera', 'O rebento de Jessé'],
  pastores: ['Vigília do Natal'],
  'sonho-jose': ['Ó Adonai'],
  mulheres: ['Não tenhais medo'],
  sinagoga: ['Na sinagoga de Nazaré', 'Hoje se cumpriu', 'Nenhum profeta é aceito', 'O banho de Naamã'],
  ensina: ['Com autoridade'],
  leproso: ['De joelhos', 'Se queres, podes', 'Não contes a ninguém'],
  telhado: ['Levanta-te', 'Perdoado antes de andar'],
  sogra: ['Ao pôr do sol', 'A sogra de Pedro'],
  enfermos: ['Todos queriam tocá-lo'],
  espigas: ['Feito para o homem', 'O Senhor do sábado'],
  mao: ['Estende a tua mão', 'Estende a mão'],
  doze: ['Os Doze'],
  envio: ['Dois a dois', 'Nada para o caminho', 'Paz a esta casa', 'De graça recebestes'],
  exortacao: ['Nem um pardal', 'Cinco pardais', 'Confessar diante dos homens', 'A quem muito foi dado', 'Quem não é contra nós', 'Um copo de água', 'Pedra de tropeço', 'Aumenta a nossa fé', 'Simples servos'],
  oficial: ['Vai, teu filho vive'],
  adultera: ['A primeira pedra'],
  'dez-leprosos': ['Os dez leprosos', 'O que voltou'],
  encurvada: ['Filha de Abraão'],
  tesouro: ['O tesouro e a pérola', 'Onde está o tesouro'],
  publicano: ['O publicano no templo', 'O fariseu e o publicano'],
  zaqueu: ['Desce depressa'],
  figueira: ['Debaixo da figueira'],
  fariseus: ['Um sinal do céu', 'O sinal de Jonas', 'O que sai do coração', 'O que vem de dentro'],
  'ai-de-vos': ['Fardos nos ombros alheios', 'Sepulcros caiados', 'Um só é o Pai', 'O maior seja servo'],
  refeicao: ['O último lugar', 'Os que não podem retribuir', 'As desculpas dos convidados', 'Um filho no poço'],
  'pedra-angular': ['A pedra rejeitada', 'A pedra angular'],
  betesda: ['Queres ficar curado?'],
  jerusalem: ['Bendito o que vem'],
  apedrejar: ['Antes de Abraão', 'Crede nas obras'],
  'no-templo': ['A sua hora', 'A verdade vos libertará', 'Da morte para a vida', 'As Escrituras dão testemunho'],
  mudo: ['O dedo de Deus', 'A casa varrida'],
  'lava-pes': ['Quem recebe o enviado'],
  judas: ['Trinta moedas'],
  'judas-sai': ['Era noite'],
  milagres: ['O alimento que permanece'],
  'ultimo-sermao': ['Faremos nele morada', 'A videira e os ramos', 'Escolhidos do mundo', 'O Defensor virá', 'Um pouco de tempo', 'Pedi em meu nome'],
  conversa: ['A minha paz vos dou', 'Eu vos chamo amigos', 'Vós dareis testemunho', 'A verdade plena', 'A tristeza em alegria', 'Guardar a sua palavra'],
  filipe: ['Muitas moradas'],
  'visao-de-zacarias': ['Ó Raiz de Jessé'],
  magnificat: ['Ó Rei das nações'],
  virgens: ['O óleo das lâmpadas', 'As virgens prudentes'],
  destruicao: ['Nem um fio de cabelo', 'Levantai a cabeça', 'A figueira e o verão'],
  'pai-nosso': ['Quando rezardes', 'Ensina-nos a rezar'],
  'mulher-na-multidao': ['Feliz quem ouve'],
  comunhao: ['O pão vivo', 'A quem iremos?'],
  digno: ['Eu não sou digno', 'Pedir por outro'],
  conselho: ['Um só pelo povo'],
  portico: ['Ninguém as arrebatará'],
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
  ['Ó Chave de Davi', IMAGES['anunciacao-do-senhor']],
  ['Ó Oriente', IMAGES.visitacao],
  ['Ó Emanuel', IMAGES['zacarias-e-isabel']],
  ['Um jugo suave', IMAGES['sagrado-coracao']],
  ['O jugo suave', IMAGES['sagrado-coracao']],
  ['Quando for levantado', IMAGES['exaltacao-da-santa-cruz']],
  ['Filhos da ressurreição', IMAGES.pascoa],
  ['O Deus dos vivos', IMAGES.pascoa],
  ['Deus dos vivos', IMAGES.pascoa],
  ['Minha mãe e meus irmãos', IMAGES['sagrada-familia']],
  ['A família de Jesus', IMAGES['sagrada-familia']],
  ['A família que escuta', IMAGES['sagrada-familia']],
])

const { montanha, pastor, semeador, luz, angelus, deserto, horto, cruz, pedro, veronica, ecce, corrida, noli, caminho, emaus, mulheres, despedida, antonello, batista, pastores, anjo } = GOSPEL_ART

/** Só pinturas que não contam a cena de outro dia: entram quando o Evangelho não tem uma sua. */
const SEASON_PAINTINGS: Readonly<Record<Season, readonly ArtImage[]>> = {
  advento: [IMAGES.advento, antonello, GOSPEL_ART['sonho-jose'], IMAGES['anunciacao-do-senhor'], batista],
  natal: [IMAGES.natal, pastores, anjo],
  comum: [montanha, pastor, semeador, luz, angelus],
  quaresma: [deserto, horto, cruz, pedro, veronica, ecce],
  triduo: [IMAGES['sexta-feira-santa']],
  pascoa: [corrida, noli, caminho, emaus, mulheres, IMAGES.pascoa, despedida],
}

const DAY_MS = 86_400_000

export function hasOwnPainting(title: string | undefined): boolean {
  return title !== undefined && TITLE_PAINTING.has(title)
}

export function paintingForDay(day: LiturgicalDay, title: string | undefined): ArtImage {
  const own = title ? TITLE_PAINTING.get(title) : undefined
  if (own) return own
  const options = SEASON_PAINTINGS[day.season]
  return options[Math.floor(day.date.getTime() / DAY_MS) % options.length]
}
