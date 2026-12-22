import type { CardContent } from '../types'

export const ORDINARY_SUNDAYS_B: Readonly<Record<number, CardContent>> = {
  2: {
    titulo: 'Que procurais?',
    texto:
      'As primeiras palavras de Jesus no Evangelho de São João são uma pergunta: "Que procurais?" (Jo 1,35-42). O adulto que pede o Batismo ouve algo parecido: perguntam o que ele busca na Igreja, e a resposta é "a fé" (Catecismo, 1253). Os dois discípulos também não chegaram com tudo entendido. Foram, ficaram com Jesus o resto daquele dia, e André saiu dali para buscar o irmão.',
    paraViverHoje: 'Responder por escrito, em uma linha, à pergunta de Jesus: o que eu procuro quando vou à Missa?',
  },
  3: {
    titulo: 'O tempo se cumpriu',
    texto:
      'São Marcos resume a pregação de Jesus num só versículo: o Reino está próximo, é hora de mudar de vida e crer na boa notícia (Mc 1,14-20). Na Quarta-feira de Cinzas, uma das fórmulas que o sacerdote pode dizer ao impor as cinzas repete esse convite palavra por palavra. Simão, André, Tiago e João entenderam na hora: largaram o trabalho pelo meio e foram atrás dele.',
    paraViverHoje: 'Largar por uma hora o que prende a atenção, como o celular, e dar esse tempo a Deus e à família.',
  },
  4: {
    titulo: 'Com autoridade',
    texto:
      'Na sinagoga de Cafarnaum, um espírito impuro reconhece Jesus antes que os homens o reconheçam, e uma ordem curta basta para fazê-lo sair (Mc 1,21-28). O Batismo guarda a memória dessa vitória: antes da água, a Igreja reza uma oração de exorcismo, e os pais e padrinhos, ou o próprio adulto, renunciam ao demônio e professam a fé. Quem pertence a Cristo não precisa viver com medo do mal.',
    paraViverHoje: 'Descobrir a data do próprio Batismo e anotá-la na agenda, para festejá-la todo ano.',
  },
  5: {
    titulo: 'Ao pôr do sol',
    texto:
      'Depois do pôr do sol, a cidade inteira leva os seus doentes à porta da casa de Simão (Mc 1,29-39). Esperaram essa hora porque era sábado, e para os judeus o dia termina quando o sol se põe. A Igreja guarda esse modo de contar nos domingos e nas solenidades, que começam na tarde da véspera. Por isso a Missa do fim da tarde de sábado já pode ser a do domingo.',
    paraViverHoje: 'Levantar dez minutos mais cedo num dia desta semana e rezar antes que a casa acorde, como Jesus faz neste Evangelho.',
  },
  6: {
    titulo: 'Quero, fica limpo',
    texto:
      'Pela Lei, o leproso vivia fora do povoado e avisava de longe que era impuro; este chega perto, de joelhos, e Jesus estende a mão até ele (Mc 1,40-45). Bastava uma palavra, e ainda assim Ele quis o contato. Nos sacramentos esse gesto continua: água derramada, óleo na testa, mãos impostas sobre a cabeça (Catecismo, 1504). Deus nos alcança também pelo corpo.',
    paraViverHoje: 'Cumprimentar com um aperto de mão ou um abraço alguém que costuma ser evitado.',
  },
  7: {
    titulo: 'Os teus pecados estão perdoados',
    texto:
      'Antes de mandar o paralítico andar, Jesus lhe fala dos pecados, e os escribas se escandalizam: só Deus pode perdoá-los (Mc 2,1-12). Tinham razão quanto a Deus, e não perceberam quem estava diante deles. Esse perdão se ouve hoje na confissão, quando o sacerdote, em nome de Cristo, diz: "Eu te absolvo dos teus pecados". As pernas curadas vieram como sinal do que ninguém podia ver.',
    paraViverHoje: 'Aprender de cor um ato de contrição, para tê-lo pronto na próxima confissão.',
    oracoes: [{ prayerId: 'ato-de-contricao', motivo: 'A oração que o penitente reza na confissão.' }],
  },
  8: {
    titulo: 'Vinho novo, odres novos',
    texto:
      'Perguntam a Jesus por que os seus discípulos não jejuam, e Ele responde falando de casamento: não se faz jejum no meio da festa (Mc 2,18-22). Virá o dia, acrescenta, em que o noivo será tirado. A Igreja, esposa de Cristo, vive os dois tempos: faz festa a cada domingo e jejua em dias marcados. Os dias de jejum obrigatório são dois, a Quarta-feira de Cinzas e a Sexta-feira Santa.',
    paraViverHoje: 'Arrumar com capricho a mesa deste domingo, mesmo que a comida seja simples.',
  },
  9: {
    titulo: 'O Senhor do sábado',
    texto:
      'Num sábado, Jesus cura na sinagoga um homem de mão ressequida, e isso basta para que comecem a tramar a sua morte (Mc 2,23–3,6). Para Ele, o repouso existe para o bem das pessoas. A Igreja ensina o mesmo sobre o domingo: quem precisa trabalhar para sustentar a família, ou serve em lugares como hospitais, tem um motivo legítimo (Catecismo, 2185). E fazer o bem nunca quebra o descanso.',
    paraViverHoje: 'Passar uma hora deste domingo com um doente ou com alguém que mora sozinho.',
  },
  10: {
    titulo: 'Minha mãe e meus irmãos',
    texto:
      'Avisam Jesus de que a mãe e os irmãos estão do lado de fora e o procuram (Mc 3,20-35). Muita gente estranha ao ouvir falar em irmãos de Jesus. Na Bíblia a palavra vale também para parentes próximos, e a Igreja sempre a entendeu assim, pois Maria não teve outros filhos (Catecismo, 500). Jesus aproveita a cena para alargar a família: nela cabe todo aquele que obedece ao Pai.',
    paraViverHoje: 'Rezar uma Ave-Maria pela família de sangue e outra pela família da fé.',
  },
  11: {
    titulo: 'O grão de mostarda',
    texto:
      'O agricultor lança a semente, dorme e acorda, e a planta brota sem que ele saiba como (Mc 4,26-34). Com essa imagem Jesus explica o Reino de Deus, o mesmo que pedimos no Pai-Nosso ao dizer "venha a nós o vosso Reino". Quem começou há pouco na fé às vezes se aflige por não ver progresso. A parábola consola: a nossa parte é semear e cuidar, e a vida que nasce é obra de Deus.',
    paraViverHoje: 'Escolher uma oração curta e rezá-la na mesma hora, todos os dias, até o próximo domingo.',
    ilustracao: 'ramo',
  },
  12: {
    titulo: 'Até o vento lhe obedece',
    texto:
      'Enquanto as ondas enchem o barco, Jesus dorme na popa com a cabeça num travesseiro, detalhe que só São Marcos conta (Mc 4,35-41). Desde os primeiros séculos os cristãos veem nessa barca uma figura da Igreja. A parte do edifício onde fica o povo chama-se nave, do latim navis, navio. Dentro dela também se passa por tempestades, e o Senhor está a bordo.',
    paraViverHoje: 'Olhar, na próxima Missa, para o teto e as paredes da nave e rezar por quem está ali com você.',
  },
  13: {
    titulo: 'Talitha kum',
    texto:
      'São Marcos escreve em grego, mas conserva em aramaico, a língua de Jesus, a ordem dada à filha de Jairo: Talitha kum (Mc 5,21-43). A Missa também guarda palavras de outras línguas, ditas há séculos sem tradução: amém, aleluia e hosana vêm do hebraico, e Kyrie eleison, do grego. São fios que ligam a nossa boca à dos primeiros cristãos.',
    paraViverHoje: 'Dizer o aleluia da próxima Missa lembrando o que ele significa: louvai o Senhor.',
  },
  14: {
    titulo: 'O carpinteiro de Nazaré',
    texto:
      'Os vizinhos não conseguem acreditar que aquele mestre seja o carpinteiro que conhecem, o filho de Maria (Mc 6,1-6). É o único versículo dos Evangelhos em que Jesus é chamado assim, pelo ofício; São Mateus escreve "filho do carpinteiro". O Filho de Deus viveu a maior parte da vida trabalhando com as mãos, sem que ninguém reparasse. O trabalho comum pode ser lugar de encontro com Deus.',
    paraViverHoje: 'Oferecer a Deus, antes de começar, a primeira tarefa de cada dia desta semana.',
    oracoes: [{ prayerId: 'oferecimento-do-dia', motivo: 'Entrega a Deus o trabalho do dia.' }],
  },
  15: {
    titulo: 'Dois a dois',
    texto:
      'Os Doze partem quase sem bagagem, pregam a conversão e ungem com óleo muitos doentes, que ficam curados (Mc 6,7-13). O Concílio de Trento viu nesse óleo um primeiro aceno à Unção dos Enfermos, que a carta de São Tiago recomenda abertamente (Tg 5,14-15). O sacramento é para quem adoece gravemente ou se enfraquece com a idade, e convém pedi-lo cedo, sem esperar a última hora.',
    paraViverHoje: 'Perguntar na secretaria da paróquia como chamar o padre para um doente, e guardar o telefone.',
  },
  16: {
    titulo: 'Como ovelhas sem pastor',
    texto:
      'Os apóstolos voltam da missão com tanta gente em volta que nem conseguem comer, e Jesus os leva de barco para um lugar deserto (Mc 6,30-34). O mesmo convite inspira os retiros que paróquias e casas religiosas oferecem: um dia, ou alguns, de silêncio com Deus. Também antes da Missa a Igreja recomenda o silêncio, para que cada um se prepare para o que vai celebrar.',
    paraViverHoje: 'Chegar dez minutos antes à próxima Missa e ficar em silêncio no banco.',
  },
  17: {
    titulo: 'Cinco pães e dois peixes',
    texto:
      'A Igreja deixa São Marcos por algumas semanas e passa a ler o capítulo 6 de São João, que começa com a multidão saciada na relva (Jo 6,1-15). No fim há um cuidado que vale notar: Jesus manda recolher os pedaços, para que nada se perca. Na Missa, depois da comunhão, o sacerdote faz algo parecido, quando junta os fragmentos da hóstia e purifica a patena e o cálice.',
    paraViverHoje: 'Aproveitar ou repartir, durante a semana, tudo o que sobrar das refeições.',
    ilustracao: 'calice',
  },
  18: {
    titulo: 'O pão da vida',
    texto:
      'A multidão procura Jesus porque comeu até se fartar, e Ele a convida a desejar um alimento que não estraga (Jo 6,24-35). O jejum de uma hora antes da comunhão aponta para isso: um pouco de fome no corpo acorda a fome de Deus. Água e remédios não o quebram, e os idosos, os doentes e quem cuida deles podem comungar mesmo que tenham comido há menos tempo.',
    paraViverHoje: 'Usar a hora de jejum antes da Missa para escolher uma intenção e levá-la ao altar.',
    ilustracao: 'calice',
  },
  19: {
    titulo: 'O pão vivo',
    texto:
      'Os antepassados comeram o maná e morreram; quem come do pão que Jesus dá viverá para sempre (Jo 6,41-51). A primeira leitura mostra Elias exausto no deserto, acordado por um anjo que lhe traz pão para a viagem. Há uma palavra antiga para isso, viático, provisão de estrada. É o nome da comunhão dada a quem está perto da morte, alimento para a última travessia.',
    paraViverHoje: 'Rezar por alguém que está no fim da vida e oferecer ajuda à família dessa pessoa.',
    ilustracao: 'calice',
  },
  20: {
    titulo: 'Verdadeira comida',
    texto:
      'Os ouvintes se chocam, e Jesus não suaviza nada do que disse sobre comer a sua carne e beber o seu sangue (Jo 6,51-58). A Igreja as toma ao pé da letra, e por isso o ministro diz, ao mostrar a hóstia: "O Corpo de Cristo". A resposta é uma só palavra, "Amém", e Santo Agostinho pedia aos fiéis que fossem membros do corpo de Cristo para que esse amém fosse verdadeiro (Catecismo, 1396).',
    paraViverHoje: 'Dizer com voz clara o "Amém" da comunhão ou, se ainda não comunga, convidar Jesus em silêncio.',
    oracoes: [{ prayerId: 'alma-de-cristo', motivo: 'Oração tradicional de quem acabou de comungar.' }],
    ilustracao: 'calice',
  },
  21: {
    titulo: 'A quem iremos?',
    texto:
      'Muitos acham duras as palavras de Jesus sobre a Eucaristia, e Ele pergunta aos Doze se também querem partir (Jo 6,60-69). Pedro não diz que entendeu tudo; diz que não tem outro a quem ir. Pouco antes de comungar, o sacerdote pode rezar em voz baixa uma oração com o mesmo espírito: pede para guardar os mandamentos e nunca se separar do Senhor. Nesse momento os fiéis também rezam em silêncio.',
    paraViverHoje: 'Pedir a Jesus, no silêncio antes da comunhão, a graça de não se afastar dele nesta semana.',
    oracao: 'Senhor, não permitais que eu me separe de vós.',
  },
  22: {
    titulo: 'O que sai do coração',
    texto:
      'Os fariseus reparam que os discípulos comem sem lavar as mãos do modo prescrito, e Jesus leva a conversa para o lugar onde o mal começa (Mc 7,1-8.14-15.21-23). Na preparação das oferendas, o sacerdote lava as mãos ao lado do altar. O gesto é de fora e fala de dentro: enquanto a água corre, ele pede em voz baixa que Deus o purifique dos seus pecados.',
    paraViverHoje: 'Rezar, ao lavar as mãos antes das refeições: Senhor, lavai também o meu coração.',
  },
  23: {
    titulo: 'Efatá: abre-te',
    texto:
      'Jesus leva o surdo para longe da multidão, toca-lhe os ouvidos e a língua, ergue os olhos ao céu e suspira antes de dizer a palavra que o cura (Mc 7,31-37). O ritual do Batismo guarda esse gesto com o mesmo nome, Éfeta: o ministro toca os ouvidos e a boca do batizado e pede que ele possa ouvir a Palavra e professar a fé. A ordem ensina algo: primeiro escutar, depois falar.',
    paraViverHoje: 'Ouvir alguém até o fim hoje, sem interromper e sem preparar a resposta.',
  },
  24: {
    titulo: 'Quem dizeis que eu sou?',
    texto:
      'No meio do seu Evangelho, São Marcos põe a pergunta que ninguém pode responder por outro, sobre quem é Jesus (Mc 8,27-35). Pedro acerta o título, Messias, e logo tropeça ao ouvir falar da cruz. Aos domingos, depois da homilia, todos se levantam e respondem com o Creio. A palavra está no singular: cada um fala por si, e as vozes se juntam numa só fé.',
    paraViverHoje: 'Rezar o Creio devagar e marcar a frase que pede mais estudo.',
    oracoes: [{ prayerId: 'credo-apostolos', motivo: 'A resposta da Igreja à pergunta de Jesus.' }],
    ilustracao: 'cruz',
  },
  25: {
    titulo: 'O primeiro será o servo',
    texto:
      'Os discípulos se calam quando Jesus pergunta sobre o que discutiam no caminho (Mc 9,30-37). A resposta dele usa uma palavra que a Igreja adotou: em grego, "servo de todos" se diz com o termo diákonos. O diácono, que na Missa proclama o Evangelho e ajuda no altar, foi ordenado para servir, também aos pobres. A criança que Jesus abraça lembra a quem esse serviço se dirige primeiro.',
    paraViverHoje: 'Fazer em casa, sem avisar, a tarefa de que ninguém gosta.',
  },
  26: {
    titulo: 'Quem não é contra nós',
    texto:
      'João quer proibir um homem que expulsava demônios em nome de Jesus sem andar com o grupo, e Jesus não deixa (Mc 9,38-43.45.47-48). Depois vem um aviso severo sobre quem derruba a fé dos pequenos. Escândalo vem do grego skándalon, pedra em que se tropeça. Na linguagem da Igreja, é a atitude que leva outra pessoa a fazer o mal (Catecismo, 2284), mesmo quando ninguém se espanta com ela.',
    paraViverHoje: 'Rever uma palavra ou um hábito que possa afastar alguém da fé, e corrigi-lo nesta semana.',
  },
  27: {
    titulo: 'O que Deus uniu',
    texto:
      'Perguntam a Jesus sobre o divórcio, e Ele volta ao relato da criação: homem e mulher, uma só carne (Mc 10,2-16). Muita gente pensa que é o padre quem casa os noivos. Na tradição latina, os ministros do sacramento são os próprios esposos, que o dão um ao outro ao dizer o consentimento; o padre ou o diácono acolhe esse sim em nome da Igreja e abençoa os dois (Catecismo, 1623).',
    paraViverHoje: 'Agradecer, com uma mensagem ou um telefonema, a um casal que dá bom exemplo.',
  },
  28: {
    titulo: 'Uma coisa te falta',
    texto:
      'São Marcos anota um pormenor que os outros não trazem: antes de pedir ao homem rico que vendesse tudo, Jesus olhou para ele com amor (Mc 10,17-30). O convite que ele recusou, outros aceitaram. Os religiosos prometem pobreza, castidade e obediência, os chamados conselhos evangélicos. Quem vive no mundo não faz esses votos, mas ouve a mesma pergunta: que bem me impede de seguir livre?',
    paraViverHoje: 'Dar a quem precisa uma coisa boa, que ainda faria alguma falta.',
  },
  29: {
    titulo: 'Para servir',
    texto:
      'Tiago e João pedem os dois lugares de honra, e Jesus lhes oferece o seu cálice, que é o da Paixão (Mc 10,35-45). No seu grupo, grande é quem se põe a serviço. Um dos títulos do Papa, usado por São Gregório Magno já no século VI, é "servo dos servos de Deus". A palavra ministro, que a Igreja aplica a tantas funções da Missa, também quer dizer servidor em latim.',
    paraViverHoje: 'Fazer um favor a alguém que costuma servir você: o porteiro, a cozinheira, o gari.',
  },
  30: {
    titulo: 'Mestre, que eu veja',
    texto:
      'Mandam Bartimeu calar a boca, e ele grita mais alto: "Jesus, Filho de Davi, tem piedade de mim!" (Mc 10,46-52). Esse grito e o pedido do publicano estão na origem da oração de Jesus, muito amada no Oriente cristão: "Senhor Jesus Cristo, Filho de Deus, tende piedade de mim, pecador" (Catecismo, 2667). Repete-se devagar, e cabe no caminho, na fila e na noite sem sono.',
    paraViverHoje: 'Repetir dez vezes a oração de Jesus, devagar, num momento de espera.',
    oracao: 'Senhor Jesus Cristo, Filho de Deus, tende piedade de mim, pecador.',
  },
  31: {
    titulo: 'Ouve, Israel',
    texto:
      'Ao escriba que pergunta pelo maior mandamento, Jesus responde com a oração que os judeus rezam de manhã e à noite, o Shemá (Mc 12,28b-34). O nome é a sua primeira palavra em hebraico: "Ouve". Ela aparece também na primeira leitura deste domingo (Dt 6,2-6). Os cristãos também abrem e fecham o dia com Deus, e a ordem continua igual: primeiro escutar, depois amar com tudo o que se tem.',
    paraViverHoje: 'Dizer uma frase a Deus ao acordar e outra ao deitar, todos os dias até o próximo domingo.',
  },
  32: {
    titulo: 'A oferta da viúva',
    texto:
      'Sentado diante do cofre do Templo, Jesus vê os ricos darem muito e uma viúva deixar duas moedinhas (Mc 12,38-44). A coleta da Missa vem de longe. Por volta do ano 155, São Justino conta que os cristãos, depois da Eucaristia, davam cada um o que queria, e que o recolhido socorria os órfãos, as viúvas, os doentes e os presos. O dinheiro posto na cesta faz parte da oferta de si mesmo.',
    paraViverHoje: 'Preparar em casa, com intenção, o que será dado na coleta do próximo domingo.',
  },
  33: {
    titulo: 'A figueira e o verão',
    texto:
      'Os brotos da figueira avisam que o verão está perto, e Jesus pede que se espere assim a sua volta, sem tentar adivinhar o dia (Mc 13,24-32). O ano litúrgico está terminando, e o assunto é a esperança. Em cada Missa, depois da consagração, o povo responde a essa promessa: anuncia a morte do Senhor, proclama a sua ressurreição e pede "Vinde, Senhor Jesus!".',
    paraViverHoje: 'Rezar "Vinde, Senhor Jesus" diante de uma notícia ruim, antes de passá-la adiante.',
    oracao: 'Vinde, Senhor Jesus!',
  },
}
