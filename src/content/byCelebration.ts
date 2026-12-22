import { cascudo } from './traditions/fontes'
import type { CardContent } from './types'

export const CARDS_BY_CELEBRATION: Readonly<Record<string, CardContent>> = {
  'santa-maria-mae-de-deus': {
    titulo: 'Mãe de Deus',
    texto:
      'O ano civil começa aos pés de Maria. A Igreja a chama Mãe de Deus porque o Menino que ela trouxe ao mundo é verdadeiro Deus. É também o Dia Mundial da Paz.',
    paraViverHoje: 'Começar o ano rezando juntos, em família, uma dezena do terço pela paz.',
    oracao: 'Santa Maria, Mãe de Deus, rogai por nós.',
    ilustracao: 'lirio',
  },
  epifania: {
    titulo: 'Os Reis Magos',
    texto:
      'Os Magos seguiram a estrela até Belém e ofereceram ouro, incenso e mirra: ouro ao Rei, incenso a Deus, mirra ao homem que haveria de morrer. Neles, todos os povos chegam a Cristo.',
    paraViverHoje: 'Pedir na paróquia o giz bento e marcar a porta de casa, rezando juntos pela família e por quem entrar nela.',
    ilustracao: 'estrela',
  },
  'batismo-do-senhor': {
    texto:
      'Jesus desce às águas do Jordão e o céu se abre: o Pai fala e o Espírito desce como pomba. Hoje termina o Tempo do Natal.',
    paraViverHoje: 'Descobrir a data do próprio batismo e agradecer por ela. Se tiver padrinhos vivos, mandar uma mensagem.',
    ilustracao: 'pomba',
  },
  'apresentacao-do-senhor': {
    titulo: 'Festa das Candeias',
    texto:
      'Quarenta dias depois do Natal, Maria e José levam o Menino ao Templo, e o velho Simeão o reconhece como luz das nações. Por isso se bênzem as velas neste dia.',
    paraViverHoje: 'Levar uma vela para ser abençoada na Missa e guardá-la para os momentos de oração em casa.',
    ilustracao: 'vela',
  },
  'sao-jose': {
    titulo: 'São José',
    texto:
      'Guardião da Sagrada Família, trabalhador silencioso, padroeiro da Igreja e da boa morte. Os Evangelhos não guardam nenhuma palavra sua, só a sua obediência.',
    paraViverHoje: 'Confiar a São José uma necessidade concreta da casa: trabalho, moradia, sustento.',
    oracao: 'São José, rogai por nós.',
    ilustracao: 'lirio',
  },
  'anunciacao-do-senhor': {
    titulo: 'O Sim de Maria',
    texto:
      'O anjo Gabriel anuncia a Maria que ela será a Mãe do Salvador, e ela responde: faça-se. Nove meses antes do Natal, a Igreja celebra o Verbo que se fez carne.',
    oracao: 'Eis a serva do Senhor; faça-se em mim segundo a vossa palavra.',
    ilustracao: 'lirio',
  },
  'quarta-feira-de-cinzas': {
    titulo: 'Lembra-te que és pó',
    texto:
      'Começa a Quaresma: quarenta dias de oração, jejum e esmola. As cinzas na testa lembram que a vida é breve e que o coração precisa voltar para Deus.',
    paraViverHoje: 'Dia de jejum e abstinência de carne. Escolher uma renúncia concreta para levar até a Páscoa.',
    ilustracao: 'cruz',
  },
  'domingo-de-ramos': {
    titulo: 'Domingo de Ramos',
    texto:
      'Jesus entra em Jerusalém aclamado com ramos, e na mesma Missa se lê a sua Paixão. Começa a Semana Santa.',
    paraViverHoje: 'Levar os ramos bentos para casa e colocá-los atrás do crucifixo até o próximo ano.',
    ilustracao: 'ramo',
  },
  'quinta-feira-santa': {
    titulo: 'A Ceia do Senhor',
    texto:
      'À noite, a Missa da Ceia do Senhor recorda a instituição da Eucaristia e do sacerdócio, e o lava-pés. Depois, o Santíssimo é levado ao altar da reposição.',
    paraViverHoje: 'Ficar um tempo em vigília diante do Santíssimo depois da Missa.',
    ilustracao: 'calice',
  },
  'sexta-feira-santa': {
    titulo: 'A Paixão do Senhor',
    texto:
      'O único dia do ano sem Missa. A Igreja lê a Paixão, reza pelo mundo inteiro e adora a Cruz. É dia de silêncio.',
    paraViverHoje: 'Jejum e abstinência. Às três da tarde, parar e rezar diante de um crucifixo.',
    ilustracao: 'cruz',
  },
  'sabado-santo': {
    titulo: 'O Grande Silêncio',
    texto:
      'O Senhor repousa no sepulcro e a Igreja espera junto dele, com Maria. À noite, a Vigília Pascal acende o fogo novo e canta a Ressurreição.',
    paraViverHoje: 'Manter a casa em silêncio durante o dia e participar da Vigília Pascal.',
    ilustracao: 'vela',
  },
  pascoa: {
    titulo: 'Cristo Ressuscitou',
    texto:
      'A maior festa do ano. O túmulo está vazio: a morte não tem a última palavra. A alegria da Páscoa dura cinquenta dias, até Pentecostes.',
    paraViverHoje: 'Uma mesa bonita em família, com toalha branca e flores. Cumprimentar dizendo: Cristo ressuscitou!',
    oracao: 'Aleluia!',
    ilustracao: 'cruz',
  },
  'divina-misericordia': {
    texto:
      'O oitavo dia da Páscoa é o Domingo da Divina Misericórdia, pedido por Jesus a Santa Faustina. É dia de confiar, sobretudo quem carrega culpas antigas.',
    oracao: 'Jesus, eu confio em vós.',
    ilustracao: 'cruz',
  },
  ascensao: {
    texto:
      'Quarenta dias depois da Páscoa, Jesus sobe ao céu diante dos discípulos. No Brasil, a festa é celebrada no domingo.',
    paraViverHoje: 'Rezar a novena ao Espírito Santo, que começou na sexta-feira e vai até a véspera de Pentecostes.',
    ilustracao: 'pomba',
  },
  pentecostes: {
    titulo: 'Pentecostes',
    texto:
      'O Espírito Santo desce sobre os apóstolos reunidos com Maria, em línguas de fogo. É o aniversário da Igreja. Termina o Tempo Pascal.',
    oracao: 'Vinde, Espírito Santo, enchei os corações dos vossos fiéis.',
    ilustracao: 'pomba',
  },
  'santissima-trindade': {
    texto:
      'Um só Deus em três Pessoas: Pai, Filho e Espírito Santo. Todo sinal da cruz é uma pequena profissão de fé na Trindade.',
    paraViverHoje: 'Fazer o sinal da cruz devagar, prestando atenção em cada palavra.',
    ilustracao: 'estrela',
  },
  'corpus-christi': {
    titulo: 'Corpus Christi',
    texto:
      'A Igreja leva o Santíssimo Sacramento pelas ruas. No Brasil, é tradição enfeitar o caminho da procissão com tapetes de serragem colorida, flores e sal.',
    paraViverHoje: 'Participar da procissão ou ajudar a montar os tapetes da paróquia.',
    ilustracao: 'calice',
  },
  'sagrado-coracao': {
    texto:
      'O Coração de Jesus, ferido pela lança, é sinal do amor que não desiste de ninguém. Junho é o mês dedicado a ele.',
    paraViverHoje: 'Entronizar uma imagem do Sagrado Coração em casa ou renovar a consagração da família.',
    oracao: 'Sagrado Coração de Jesus, eu confio em vós.',
    ilustracao: 'cruz',
  },
  'santo-antonio': {
    texto:
      'Pregador português, doutor da Igreja, morreu em Pádua. No Brasil, é lembrado nas festas juninas, no pão de Santo Antônio e como protetor dos noivos e das coisas perdidas.',
    paraViverHoje: 'Levar o pão bento de Santo Antônio para casa e partilhar com quem precisa.',
    ilustracao: 'lirio',
  },
  'natividade-de-sao-joao-batista': {
    titulo: 'São João',
    texto:
      'Só de três nascimentos a Igreja faz festa: o de Jesus, o de Maria e o de João Batista, o precursor, que veio preparar o caminho do Senhor.',
    costumes: [
      {
        texto:
          'As fogueiras de São João chegaram ao Brasil com os portugueses. Em 1583, o jesuíta Fernão Cardim contava que, entre as festas que os índios celebravam com mais alegria, a primeira eram as fogueiras de São João, porque as aldeias ardiam em fogos e todos saltavam sobre elas.',
        fonte: cascudo('João', '404-405'),
      },
      {
        texto:
          'Diz a tradição popular que São João dorme durante o seu dia, porque, se acordasse e visse o clarão das fogueiras acesas em sua honra, não resistiria ao desejo de descer do céu, e o mundo acabaria pelo fogo. Daí a cantiga: "Acorda, João! João está dormindo, não acorda, não!"',
        fonte: cascudo('João', '404'),
        lenda: true,
      },
    ],
    ilustracao: 'vela',
  },
  'pedro-e-paulo': {
    texto:
      'Pedro, o pescador a quem Jesus entregou as chaves; Paulo, o perseguidor que se tornou apóstolo dos povos. Os dois morreram mártires em Roma.',
    paraViverHoje: 'Rezar pelo Papa, sucessor de Pedro.',
    ilustracao: 'palma',
  },
  assuncao: {
    titulo: 'Assunção de Maria',
    texto:
      'Terminada a sua vida na terra, Maria foi levada ao céu em corpo e alma. Ela vai na frente, mostrando onde a Igreja inteira há de chegar.',
    ilustracao: 'coroa',
  },
  'exaltacao-da-santa-cruz': {
    texto:
      'O instrumento da morte virou sinal de vitória. A festa lembra o reencontro da Cruz por Santa Helena e a dedicação da basílica do Santo Sepulcro.',
    paraViverHoje: 'Olhar com calma para o crucifixo da casa e, se não houver, colocar um.',
    ilustracao: 'cruz',
  },
  arcanjos: {
    texto:
      'Miguel defende, Gabriel anuncia, Rafael cura e acompanha no caminho. A Igreja celebra os três arcanjos que as Escrituras chamam pelo nome.',
    oracao: 'São Miguel Arcanjo, defendei-nos no combate.',
    ilustracao: 'estrela',
  },
  'santa-teresinha': {
    texto:
      'Carmelita que morreu aos 24 anos e ensinou a pequena via: fazer as coisas pequenas com grande amor. É doutora da Igreja e padroeira das missões.',
    paraViverHoje: 'Fazer hoje um gesto escondido de bondade, sem que ninguém saiba.',
    ilustracao: 'lirio',
  },
  'sao-francisco-de-assis': {
    texto:
      'Filho de comerciante rico, deixou tudo para viver pobre como Cristo. Montou o primeiro presépio vivo e cantou toda a criação como irmã.',
    paraViverHoje: 'Doar algo que está sobrando em casa.',
    ilustracao: 'cruz',
  },
  'nossa-senhora-do-rosario': {
    texto:
      'Outubro é o mês do Rosário. A festa lembra a vitória de Lepanto, atribuída à reza do Rosário por toda a cristandade.',
    paraViverHoje: 'Rezar o terço em família, ainda que seja uma dezena só.',
    ilustracao: 'lirio',
  },
  'nossa-senhora-aparecida': {
    titulo: 'Padroeira do Brasil',
    texto:
      'Em 1717, três pescadores do rio Paraíba do Sul puxaram na rede uma pequena imagem da Conceição, primeiro o corpo, depois a cabeça. Depois disso, a pesca foi farta.',
    oracao: 'Senhora Aparecida, rogai pelo Brasil.',
    ilustracao: 'coroa',
  },
  'todos-os-santos': {
    texto:
      'A festa de todos os que já estão no céu, conhecidos ou não: talvez um avô, uma vizinha, alguém da nossa família. A santidade é para todos.',
    ilustracao: 'coroa',
  },
  finados: {
    titulo: 'Finados',
    texto:
      'A Igreja reza por todos os que morreram e ainda se purificam. Rezar pelos mortos é uma das obras de misericórdia.',
    paraViverHoje: 'Visitar o cemitério, limpar o túmulo da família e rezar pelos que partiram.',
    oracao: 'Dai-lhes, Senhor, o descanso eterno, e a luz perpétua os ilumine.',
    ilustracao: 'vela',
  },
  'cristo-rei': {
    titulo: 'Cristo Rei',
    texto:
      'O último domingo do ano litúrgico. O Rei que a Igreja proclama reina de uma cruz e serve em vez de ser servido.',
    paraViverHoje: 'Preparar a coroa do Advento, que começa no próximo domingo.',
    ilustracao: 'coroa',
  },
  'sao-nicolau': {
    texto:
      'Bispo de Mira, no século IV, lembrado por ajudar os pobres em segredo. É o padroeiro das crianças, e da sua memória nasceu o costume dos presentes deixados nos sapatos na véspera da festa.',
    paraViverHoje: 'Deixar um pequeno doce no sapato das crianças da casa.',
    ilustracao: 'estrela',
  },
  'imaculada-conceicao': {
    titulo: 'Imaculada Conceição',
    texto:
      'Maria foi preservada do pecado original desde o primeiro instante da sua existência, porque seria a Mãe de Deus. É a padroeira principal do Brasil sob o título de Aparecida.',
    ilustracao: 'lirio',
  },
  'nossa-senhora-de-guadalupe': {
    texto:
      'Em 1531, no México, Maria apareceu ao índio Juan Diego, falou com ele na sua própria língua e deixou a sua imagem estampada no manto dele, que se conserva até hoje. É a padroeira da América Latina.',
    paraViverHoje: 'Levar uma flor a uma imagem de Nossa Senhora e rezar pelos povos da América.',
    ilustracao: 'lirio',
  },
  'santa-luzia': {
    texto:
      'Virgem e mártir de Siracusa, seu nome quer dizer luz. É protetora dos olhos, e no Brasil muitos fazem promessa a ela.',
    oracao: 'Santa Luzia, guardai a luz dos nossos olhos.',
    ilustracao: 'palma',
  },
  natal: {
    titulo: 'Natal do Senhor',
    texto:
      'O Verbo se fez carne e habitou entre nós. O Deus eterno nasce pequeno, numa manjedoura, e os primeiros a saber são pastores.',
    paraViverHoje: 'Colocar o Menino Jesus no presépio e rezar juntos diante dele antes da ceia.',
    oracao: 'Glória a Deus nas alturas, e paz na terra aos homens por Ele amados.',
    ilustracao: 'estrela',
  },
  'santo-estevao': {
    texto:
      'Logo depois do Natal, a Igreja lembra o primeiro mártir. Estêvão morreu apedrejado perdoando quem o matava, como Jesus.',
    paraViverHoje: 'Perdoar uma mágoa antiga, ao menos no coração.',
    ilustracao: 'palma',
  },
  'sagrada-familia': {
    texto:
      'Jesus quis crescer numa família comum, em Nazaré, com o trabalho de José e os cuidados de Maria. Toda casa cristã é chamada a ser uma pequena Igreja.',
    paraViverHoje: 'Fazer uma refeição em família sem telas e começar com uma oração.',
    ilustracao: 'lirio',
  },
}
