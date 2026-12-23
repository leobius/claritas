import type { GuidedPath } from '../types'

const path: GuidedPath = {
  id: 'quero-ser-batizado',
  titulo: 'Quero ser da Igreja. Como faço?',
  chamada: 'Para quem não recebeu o Batismo, ou recebeu e parou por ali.',
  abertura: {
    titulo: 'A vontade já é um começo.',
    texto:
      'Se você quer chegar perto de Deus, foi Ele quem chamou primeiro. Não precisa ter certeza de tudo. Jesus Cristo ama você, deu a vida para te salvar e está vivo, ao seu lado, todos os dias.',
    cena: 'porta',
  },
  passos: [
    {
      titulo: 'Com quem eu falo?',
      texto:
        'Com a secretaria da paróquia, a sala de atendimento da Igreja Católica mais perto de você. Se der vergonha, ligue ou mande mensagem para lá antes. Ou fale com o padre quando a Missa acabar.',
      dizer: 'Oi, eu queria me batizar. Como faço?',
      nota: 'Essa frase basta, o resto eles explicam. Se ninguém atender na primeira, volte. Se você tem menos de 18, vá com alguém de confiança.',
      cena: 'saida',
    },
    {
      titulo: 'É pago?',
      texto:
        'Não. O Batismo não tem preço. Algumas paróquias pedem uma oferta, ou uma ajuda para os gastos da preparação. Se você não puder, diga. Ninguém pode ficar sem o Batismo por falta de dinheiro.',
      dizer: 'Quero fazer, mas agora não consigo pagar. Como a gente resolve?',
      nota: 'Está no cânon 848 do Código de Direito Canônico, o livro das leis da Igreja.',
      cena: 'povo',
    },
    {
      titulo: 'Quanto tempo leva?',
      texto:
        'Em geral, cerca de um ano ou mais. Muitas turmas terminam na Páscoa. São encontros em grupo para conhecer Jesus, ler a Bíblia, conversar e rezar. Aos poucos, a vida vai mudando com Ele. O nome disso é comprido: catecumenato.',
      nota: 'O tempo varia de um lugar para outro. Mora com o namorado ou a namorada, ou casou só no cartório? Conte ao padre, sem medo. Isso pode mudar os passos, e ele explica o caminho.',
      cena: 'leitura',
    },
    {
      titulo: 'Trabalho e estudo. Dá?',
      texto:
        'Costuma dar. Há paróquias com encontros à noite ou no fim de semana. Se nenhum horário servir, conte ao padre como é a sua semana, ou pergunte na paróquia vizinha.',
      dizer: 'Trabalho e estudo. Tem encontro à noite ou no fim de semana?',
      nota: 'Se a turma já começou, deixe seu nome e pergunte quando abre a próxima. Para ir à Missa, não precisa esperar.',
      cena: 'banco',
    },
    {
      titulo: 'Preciso de padrinho?',
      texto:
        'Sim: um padrinho, uma madrinha ou os dois. É alguém que anda com você na fé, ajuda nas dúvidas e, se quiser, dá o ovo de Páscoa. Se você não conhece ninguém, a paróquia ajuda a encontrar.',
      dizer: 'Não conheço ninguém que possa ser meu padrinho ou minha madrinha. Vocês me ajudam?',
      nota: 'Precisa ser alguém católico, de 16 anos ou mais, que vive a fé e já fez a Primeira Comunhão e a Crisma. Pai e mãe não podem ser. Irmã, tio e amigo podem.',
      cena: 'povo',
    },
    {
      titulo: 'Tenho menos de 18. Posso?',
      texto:
        'Pode pedir. A partir dos 7 anos, a Igreja quer ouvir a própria pessoa. Antes dos 18, em geral, a família também precisa concordar. Comece por quem cuida de você. Se ouvir "agora não", Deus não se afasta. Reze, e peça de novo outro dia.',
      dizer: 'Quero me batizar. Você vai comigo falar com o padre?',
      nota: 'Não é seguro falar em casa? Conte a um adulto em quem você confia, da família, da escola ou da paróquia, e leve companhia. Se alguém machuca você, ligue 100: é de graça, a qualquer hora.',
      cena: 'porta',
    },
    {
      titulo: 'Meu Batismo foi em outra Igreja. Vale?',
      texto:
        'Se foi com água, em nome do Pai e do Filho e do Espírito Santo, em geral vale. E o Batismo se recebe uma vez só. O padre pergunta como foi e explica o que vem depois. O que você já aprendeu de Jesus vem junto.',
      dizer: 'Meu Batismo foi em outra Igreja, e eu queria entrar na Igreja Católica. Por onde começo?',
      nota: 'É assim com quem vem da Igreja Ortodoxa e de muitas Igrejas evangélicas. Se houver dúvida, o padre verifica com calma. Leve a certidão, se tiver.',
      cena: 'nave',
    },
    {
      titulo: 'Só tenho o Batismo. E agora?',
      texto:
        'Ele continua valendo, e ninguém passou da idade. Há turmas de jovens e de adultos para a Primeira Comunhão e a Crisma, a unção com óleo em que o Espírito Santo dá força para viver a fé. As duas completam o que o Batismo começou.',
      dizer: 'Não fiz a Primeira Comunhão. Tem turma para a minha idade?',
      nota: 'Antes da Primeira Comunhão vem a confissão, e na turma ensinam como é. Perdeu a certidão? A paróquia onde foi o Batismo guarda o registro num livro. Não sabe se recebeu? Pergunte em casa.',
      cena: 'altar',
    },
    {
      titulo: 'E enquanto isso?',
      texto:
        'Você já pode ir à Missa, rezar e ler os Evangelhos, a vida de Jesus contada na Bíblia. O de Marcos é o mais curto. Na hora da comunhão, por enquanto, fique no banco e reze. Muita gente fica, por muitos motivos.',
      dizer: 'Jesus, eu quero te conhecer. Estou chegando aos poucos. Me ajuda.',
      nota: 'Para a Igreja, quem entra na preparação já é da casa, antes mesmo da água.',
      cena: 'comunhao',
    },
    {
      titulo: 'A água, a luz, o seu nome',
      texto:
        'O dia pode ser assim. A Igreja no escuro. Uma vela grande entra, e a luz passa de mão em mão. Dizem o seu nome, e a água cai três vezes. Deus perdoa tudo e te dá uma vida nova, a de Cristo. Na comunhão, desta vez você também vai.',
      nota: 'É a noite de Páscoa, de sábado para Domingo, quando a Igreja celebra que Jesus ressuscitou. A Crisma costuma vir junto. Se for em outro dia, o Batismo é o mesmo.',
      cena: 'noite',
    },
  ],
  fim: {
    titulo: 'Pode entrar. Não precisa saber rezar.',
    texto:
      'Quem entra na preparação costuma ouvir uma pergunta na porta da Igreja: "Que pedes à Igreja de Deus?" A resposta é curta: "A fé." Isso você já pode pedir hoje.',
    acoes: [
      { rotulo: 'Começar a rezar', leva: { tipo: 'caminho', id: 'comecar-a-rezar' } },
      { rotulo: 'Ir à Missa pela primeira vez', leva: { tipo: 'caminho', id: 'primeira-vez' } },
      { rotulo: 'Pedir companhia', leva: { tipo: 'convite', id: 'pedir-companhia' } },
    ],
  },
  fontes: [
    'Código de Direito Canônico, câns. 97, 98, 206, 535, 748, 787 a 789, 848, 851, 852, 856, 863, 865, 866, 868, 869, 872 a 874, 877, 914 e 916.',
    'Catecismo da Igreja Católica, nn. 1213 a 1284 (a pergunta e a resposta "A fé" estão no n. 1253), 1285, 1298, 1300, 1303, 1306, 1322, 1457, 2121 e 2122.',
    'Ritual da Iniciação Cristã de Adultos (RICA), edição portuguesa, nn. 4 a 20, 42, 43, 73 a 93, 208 a 234 e 295 a 314. O diálogo da porta (n. 75) segue o texto usado no Brasil, no Manual do Catequista da Diocese de Umuarama (2020) e no Diretório Diocesano da Catequese de Osasco (2024).',
    'Papa Francisco, Evangelii gaudium (2013), nn. 47 e 164.',
    'Concílio Vaticano II, Ad gentes, nn. 13 e 14; Unitatis redintegratio, nn. 3 e 22.',
    'Diretório para a aplicação dos princípios e das normas sobre o ecumenismo (1993), nn. 95 a 101, na versão em inglês.',
    'Diretório da Pastoral dos Sacramentos da Arquidiocese de São Paulo (2024), nn. 56 a 60, com base no Guia Ecumênico da CNBB (2003), e n. 64, sobre quem vive em união sem o Matrimônio.',
    'Sobre a duração: Diretório da Catequese da Arquidiocese de São Paulo (2026), nn. 19 e 20; Diretrizes da Diocese de Luz (2014), nn. 41 e 42; Calendário da Catequese com Adultos da Diocese de Guarulhos (2025 e 2026). Sobre a confissão de quem já recebeu o Batismo: Orientações da Catequese com Adultos da Diocese de Vacaria (2025).',
    'Sobre o que se faz nos encontros: RICA, n. 19, e a estrutura dos encontros no Manual do Catequista da Diocese de Umuarama (2020), já citado.',
    'Sobre os horários, avisos de turmas à noite e no sábado: https://diariodorio.com/igreja-dos-capuchinhos-abre-inscricoes-para-batismo-eucaristia-e-crisma/ e https://www.acessa.com/cidade/arquivo/noticias/2015/02/03-inscricoes-abertas-para-primeira-eucaristia-crisma-e-retiro-de-carnaval-da-cate/',
    'Sobre os gastos da turma, aviso de paróquia com taxa de inscrição: https://diariodopara.com.br/para/paroquia-de-nazare-abre-vagas-para-eucaristia-e-crisma/',
    'Tamanho dos Evangelhos, na Nova Vulgata (vatican.va): Marcos tem 16 capítulos; João, 21; Lucas, 24; Mateus, 28.',
    'Disque 100, do Ministério dos Direitos Humanos e da Cidadania: gratuito, 24 horas, todos os dias (Agência Gov, 2026).',
  ],
}

export default path
