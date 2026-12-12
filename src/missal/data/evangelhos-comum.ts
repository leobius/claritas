import type { SundayCycle } from '../types'

export interface SundayGospel {
  readonly titulo: string
  readonly ref: string
  readonly frase: string
}

type Row = readonly [string, string, string]

const BAPTISM: Row = [
  'Depois do Jordão',
  'a festa do Batismo do Senhor',
  'o domingo que abriu esta semana foi o do Batismo, e agora Jesus começa a vida pública',
]

const A: readonly Row[] = [
  BAPTISM,
  ['Eis o Cordeiro de Deus', 'Jo 1,29-34', 'João Batista aponta para Jesus e dá testemunho de que Ele é o Filho de Deus'],
  ['Pescadores de homens', 'Mt 4,12-23', 'Jesus começa a pregar na Galileia e chama Pedro, André, Tiago e João'],
  ['As bem-aventuranças', 'Mt 5,1-12a', 'no monte, Jesus abre o grande Sermão chamando felizes os pobres em espírito, os mansos e os que choram'],
  ['Sal da terra e luz do mundo', 'Mt 5,13-16', 'o discípulo é chamado a dar sabor e a iluminar, para que os outros glorifiquem o Pai'],
  ['Eu, porém, vos digo', 'Mt 5,17-37', 'Jesus não veio abolir a Lei, mas levá-la à plenitude, até o fundo do coração'],
  ['Amai os vossos inimigos', 'Mt 5,38-48', 'Jesus pede o impossível, ser perfeito como o Pai do céu é perfeito'],
  ['Olhai os lírios do campo', 'Mt 6,24-34', 'ninguém pode servir a dois senhores; buscai primeiro o Reino de Deus'],
  ['A casa sobre a rocha', 'Mt 7,21-27', 'quem ouve a palavra e a põe em prática constrói sobre a rocha'],
  ['Misericórdia eu quero', 'Mt 9,9-13', 'Jesus chama Mateus, o cobrador de impostos, e senta-se à mesa com os pecadores'],
  ['A messe é grande', 'Mt 9,36–10,8', 'Jesus tem compaixão das multidões e envia os Doze'],
  ['Não tenhais medo', 'Mt 10,26-33', 'até os cabelos da vossa cabeça estão contados'],
  ['Quem vos recebe, a mim recebe', 'Mt 10,37-42', 'nem um copo de água fresca dado a um discípulo ficará sem recompensa'],
  ['Vinde a mim', 'Mt 11,25-30', 'o meu jugo é suave e o meu fardo é leve'],
  ['O semeador saiu a semear', 'Mt 13,1-23', 'a semente é a palavra, e a terra é o coração de quem a escuta'],
  ['O trigo e o joio', 'Mt 13,24-43', 'Deus tem paciência com o campo até o tempo da colheita'],
  ['O tesouro e a pérola', 'Mt 13,44-52', 'quem encontra o Reino vende tudo para possuí-lo'],
  ['Dai-lhes vós mesmos de comer', 'Mt 14,13-21', 'cinco pães e dois peixes alimentam uma multidão'],
  ['Coragem, sou eu', 'Mt 14,22-33', 'Pedro caminha sobre as águas enquanto olha para Jesus'],
  ['Mulher, grande é a tua fé', 'Mt 15,21-28', 'uma estrangeira arranca de Jesus a cura da filha pela humildade de sua oração'],
  ['Tu és Pedro', 'Mt 16,13-20', 'Pedro confessa o Cristo e recebe as chaves do Reino'],
  ['Tome a sua cruz', 'Mt 16,21-27', 'quem quiser salvar a sua vida vai perdê-la'],
  ['Onde dois ou três', 'Mt 18,15-20', 'a correção fraterna e a promessa de Jesus no meio dos que se reúnem em seu nome'],
  ['Setenta vezes sete', 'Mt 18,21-35', 'o perdão não tem medida, como não tem medida a dívida que Deus nos perdoou'],
  ['Os trabalhadores da última hora', 'Mt 20,1-16a', 'a generosidade de Deus não segue a nossa contabilidade'],
  ['Os dois filhos', 'Mt 21,28-32', 'um disse não e foi; outro disse sim e não foi'],
  ['Os vinhateiros', 'Mt 21,33-43', 'a pedra que os construtores rejeitaram tornou-se a pedra angular'],
  ['O banquete de núpcias', 'Mt 22,1-14', 'todos são chamados à festa do Rei, mas é preciso a veste nupcial'],
  ['Dai a César', 'Mt 22,15-21', 'dai a César o que é de César, e a Deus o que é de Deus'],
  ['O maior mandamento', 'Mt 22,34-40', 'amar a Deus de todo o coração e ao próximo como a si mesmo'],
  ['Um só é o vosso Mestre', 'Mt 23,1-12', 'quem se exalta será humilhado, e quem se humilha será exaltado'],
  ['As virgens prudentes', 'Mt 25,1-13', 'vigiai, porque não sabeis o dia nem a hora'],
  ['Os talentos', 'Mt 25,14-30', 'cada um prestará contas do que recebeu'],
  ['O Rei e o juízo', 'Mt 25,31-46', 'o Rei dirá: "o que fizestes a um destes pequeninos, a mim o fizestes"'],
]

const B: readonly Row[] = [
  BAPTISM,
  ['Vinde e vede', 'Jo 1,35-42', 'os primeiros discípulos seguem Jesus e ficam com Ele aquele dia'],
  ['O tempo se cumpriu', 'Mc 1,14-20', 'convertei-vos e crede no Evangelho; e os pescadores deixam as redes'],
  ['Com autoridade', 'Mc 1,21-28', 'em Cafarnaum, Jesus ensina como quem tem autoridade e expulsa um espírito impuro'],
  ['Todos te procuram', 'Mc 1,29-39', 'Jesus cura a sogra de Pedro e, de madrugada, retira-se para rezar'],
  ['Se queres, podes purificar-me', 'Mc 1,40-45', 'Jesus toca o leproso que ninguém tocava'],
  ['Levanta-te e anda', 'Mc 2,1-12', 'o paralítico descido pelo teto recebe primeiro o perdão, depois a cura'],
  ['Vinho novo, odres novos', 'Mc 2,18-22', 'enquanto o noivo está com eles, os amigos não jejuam'],
  ['O Senhor do sábado', 'Mc 2,23–3,6', 'o sábado foi feito para o homem, e o Filho do Homem é senhor do sábado'],
  ['Minha mãe e meus irmãos', 'Mc 3,20-35', 'quem faz a vontade de Deus é meu irmão, minha irmã e minha mãe'],
  ['O grão de mostarda', 'Mc 4,26-34', 'o Reino cresce sozinho, de noite e de dia, a partir da menor das sementes'],
  ['Até o vento lhe obedece', 'Mc 4,35-41', 'a tempestade no lago e a pergunta: "ainda não tendes fé?"'],
  ['Talitha kum', 'Mc 5,21-43', 'a mulher que toca o manto e a filha de Jairo, a quem Jesus diz "menina, levanta-te"'],
  ['Um profeta em sua terra', 'Mc 6,1-6', 'em Nazaré, Jesus se admira da falta de fé dos seus'],
  ['Dois a dois', 'Mc 6,7-13', 'os Doze são enviados sem pão, sem sacola, sem dinheiro'],
  ['Como ovelhas sem pastor', 'Mc 6,30-34', 'Jesus convida os apóstolos a descansar, e tem compaixão da multidão'],
  ['Cinco pães e dois peixes', 'Jo 6,1-15', 'a multiplicação dos pães abre o grande discurso do Pão da Vida'],
  ['Eu sou o pão da vida', 'Jo 6,24-35', 'quem vem a mim não terá mais fome'],
  ['O pão que desceu do céu', 'Jo 6,41-51', 'o pão que eu darei é a minha carne para a vida do mundo'],
  ['Verdadeira comida', 'Jo 6,51-58', 'quem come a minha carne e bebe o meu sangue permanece em mim e eu nele'],
  ['A quem iremos?', 'Jo 6,60-69', 'muitos se afastam, e Pedro responde: "Senhor, só tu tens palavras de vida eterna"'],
  ['O que sai do coração', 'Mc 7,1-8.14-15.21-23', 'não é o que entra pela boca que torna o homem impuro'],
  ['Efatá: abre-te', 'Mc 7,31-37', 'Jesus abre os ouvidos e solta a língua de um surdo-mudo'],
  ['E vós, quem dizeis que eu sou?', 'Mc 8,27-35', 'Pedro confessa o Cristo, e Jesus anuncia pela primeira vez a sua Paixão'],
  ['O primeiro será o servo', 'Mc 9,30-37', 'Jesus põe uma criança no meio dos discípulos que discutiam quem era o maior'],
  ['Quem não é contra nós', 'Mc 9,38-43.45.47-48', 'nem um copo de água dado em nome de Cristo ficará sem recompensa'],
  ['O que Deus uniu', 'Mc 10,2-16', 'o matrimônio como Deus o quis desde o princípio'],
  ['Uma coisa te falta', 'Mc 10,17-30', 'o jovem rico vai embora triste, porque tinha muitos bens'],
  ['Para servir', 'Mc 10,35-45', 'o Filho do Homem não veio para ser servido, mas para servir e dar a vida'],
  ['Mestre, que eu veja', 'Mc 10,46-52', 'o cego Bartimeu grita, é curado e segue Jesus pelo caminho'],
  ['Ouve, Israel', 'Mc 12,28b-34', 'o primeiro mandamento e o segundo, semelhante a ele'],
  ['A oferta da viúva', 'Mc 12,38-44', 'ela deu tudo o que tinha para viver'],
  ['Minhas palavras não passarão', 'Mc 13,24-32', 'o céu e a terra passarão, e o Filho do Homem virá nas nuvens'],
  ['Cristo Rei diante de Pilatos', 'Jo 18,33b-37', '"o meu reino não é deste mundo"'],
]

const C: readonly Row[] = [
  BAPTISM,
  ['As bodas de Caná', 'Jo 2,1-11', 'a pedido de Maria, Jesus transforma a água em vinho, o primeiro dos seus sinais'],
  ['Hoje se cumpriu esta Escritura', 'Lc 1,1-4; 4,14-21', 'na sinagoga de Nazaré, Jesus lê Isaías e diz que a profecia se cumpre nele'],
  ['Nenhum profeta é aceito em sua pátria', 'Lc 4,21-30', 'os de Nazaré passam da admiração à fúria'],
  ['Avança para águas mais fundas', 'Lc 5,1-11', 'a pesca milagrosa, e Pedro: "afasta-te de mim, Senhor, que sou um pecador"'],
  ['Felizes vós, os pobres', 'Lc 6,17.20-26', 'as bem-aventuranças de Lucas, seguidas dos "ai de vós"'],
  ['Sede misericordiosos', 'Lc 6,27-38', 'sede misericordiosos como o vosso Pai é misericordioso'],
  ['A árvore e os frutos', 'Lc 6,39-45', 'a boca fala do que o coração está cheio'],
  ['Eu não sou digno', 'Lc 7,1-10', 'a fé do centurião, cujas palavras a Igreja repete antes da comunhão'],
  ['Jovem, levanta-te', 'Lc 7,11-17', 'em Naim, Jesus se compadece de uma viúva e lhe devolve o filho'],
  ['Ela muito amou', 'Lc 7,36–8,3', 'a pecadora que unge os pés de Jesus recebe o perdão'],
  ['Tu és o Cristo de Deus', 'Lc 9,18-24', 'depois de rezar, Jesus pergunta quem dizem que Ele é'],
  ['Rumo a Jerusalém', 'Lc 9,51-62', 'Jesus toma com firmeza o caminho de Jerusalém, e começa a grande viagem do Evangelho de Lucas'],
  ['Os setenta e dois', 'Lc 10,1-12.17-20', 'alegrai-vos porque os vossos nomes estão escritos no céu'],
  ['O bom samaritano', 'Lc 10,25-37', 'quem é o meu próximo? Aquele de quem eu me aproximo'],
  ['Marta e Maria', 'Lc 10,38-42', 'Maria escolheu a melhor parte, que não lhe será tirada'],
  ['Senhor, ensina-nos a rezar', 'Lc 11,1-13', 'o Pai-Nosso e a parábola do amigo importuno'],
  ['O rico insensato', 'Lc 12,13-21', 'esta noite pedirão a tua vida, e para quem ficará o que acumulaste?'],
  ['Estai preparados', 'Lc 12,32-48', 'não tenhas medo, pequeno rebanho; onde está o vosso tesouro, aí estará o vosso coração'],
  ['Vim trazer fogo à terra', 'Lc 12,49-53', 'Jesus deseja que o fogo já estivesse aceso'],
  ['A porta estreita', 'Lc 13,22-30', 'virão do oriente e do ocidente sentar-se à mesa no Reino'],
  ['O último lugar', 'Lc 14,1.7-14', 'convida os pobres, os aleijados, os coxos e os cegos'],
  ['O preço de seguir', 'Lc 14,25-33', 'quem não carrega a sua cruz não pode ser meu discípulo'],
  ['O que estava perdido', 'Lc 15,1-32', 'a ovelha, a moeda e o filho pródigo: há alegria no céu por um só pecador que se converte'],
  ['O administrador esperto', 'Lc 16,1-13', 'não podeis servir a Deus e ao dinheiro'],
  ['O rico e Lázaro', 'Lc 16,19-31', 'um abismo separa o banquete do rico e o pobre à sua porta'],
  ['Aumenta a nossa fé', 'Lc 17,5-10', 'a fé do tamanho de um grão de mostarda, e os servos que fizeram o que deviam'],
  ['Os dez leprosos', 'Lc 17,11-19', 'só um volta para agradecer, e era samaritano'],
  ['A viúva insistente', 'Lc 18,1-8', 'é preciso rezar sempre, sem desanimar'],
  ['O fariseu e o publicano', 'Lc 18,9-14', '"Meu Deus, tem piedade de mim, que sou pecador"'],
  ['Zaqueu, desce depressa', 'Lc 19,1-10', 'hoje a salvação entrou nesta casa'],
  ['O Deus dos vivos', 'Lc 20,27-38', 'para Deus todos vivem'],
  ['Nem um fio de cabelo', 'Lc 21,5-19', 'é pela perseverança que salvareis as vossas vidas'],
  ['Cristo Rei na cruz', 'Lc 23,35-43', 'o bom ladrão: "hoje estarás comigo no paraíso"'],
]

const TABLE: Readonly<Record<SundayCycle, readonly Row[]>> = { A, B, C }

export function sundayGospelOf(cycle: SundayCycle, week: number): SundayGospel {
  const rows = TABLE[cycle]
  const [titulo, ref, frase] = rows[Math.min(Math.max(week, 1), rows.length) - 1]
  return { titulo, ref, frase }
}

const EVANGELISTA: Readonly<Record<SundayCycle, readonly string[]>> = {
  A: [
    'No Ano A, os domingos do Tempo Comum percorrem o Evangelho de São Mateus, que mostra Jesus como o Messias prometido a Israel, o novo Moisés que dá a Lei no monte.',
    'São Mateus organiza o ensinamento de Jesus em cinco grandes discursos, como os cinco livros da Lei: o Sermão da Montanha, o envio dos Doze, as parábolas do Reino, a vida da comunidade e o fim dos tempos.',
    'O símbolo tradicional de São Mateus é o homem alado, porque seu Evangelho começa pela genealogia humana de Cristo. É o Evangelho mais citado pelos Padres e o mais usado na liturgia antiga.',
  ],
  B: [
    'No Ano B, os domingos do Tempo Comum seguem o Evangelho de São Marcos, o mais breve dos quatro, que vai direto aos fatos e repete muitas vezes a palavra "logo".',
    'Segundo uma tradição antiga, registrada por Papias e Santo Ireneu, Marcos pôs por escrito a pregação de São Pedro em Roma. Por isso o seu Evangelho tem o olhar de uma testemunha: detalhes concretos, gestos, emoções de Jesus.',
    'O símbolo tradicional de São Marcos é o leão, porque seu Evangelho começa com a voz que clama no deserto. A pergunta que atravessa o livro é "quem é este?", e a resposta só se completa ao pé da cruz.',
  ],
  C: [
    'No Ano C, os domingos do Tempo Comum seguem o Evangelho de São Lucas, chamado o Evangelho da misericórdia: só ele conta o bom samaritano, o filho pródigo e Zaqueu.',
    'São Lucas, médico e companheiro de São Paulo, escreveu também os Atos dos Apóstolos. Seu Evangelho dá lugar especial à oração de Jesus, aos pobres, às mulheres e à ação do Espírito Santo.',
    'O símbolo tradicional de São Lucas é o touro, animal do sacrifício, porque seu Evangelho começa com Zacarias oferecendo incenso no Templo. Dante o chamou de escriba da mansidão de Cristo.',
  ],
}

export function evangelistaOf(cycle: SundayCycle, week: number): string {
  const list = EVANGELISTA[cycle]
  return list[week % list.length]
}
