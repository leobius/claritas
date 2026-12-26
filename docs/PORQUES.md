# Porquês

O código não leva comentários. As decisões que não se adivinham lendo o código ficam aqui, por assunto. Ao mudar uma delas, mude também esta página.

## Páginas e foco

- **As páginas da pilha ficam montadas em `<Activity>`.** Ao voltar para uma delas, os efeitos rodam de novo. O que só deve acontecer na chegada (rolar até o versículo, pôr o foco num campo) usa `useArrival` ou guarda que já foi feito. Sem isso, voltar joga a pessoa para o ponto de entrada.
- **`PickBar` vai direto no `body`** porque cobre a barra de abas, que fica fora do `main`. Ela recebe o foco ao abrir, porque está longe do trecho para quem ouve a tela, e o devolve ao fechar.
- **Com a letra enorme, os seletores quebram em linhas.** Uma opção escondida à direita ninguém acha.

## Hoje

- **A tela não tem cartões para ligar e desligar.** Eles repetiam o que as abas e o menu já mostram. Quem os tinha ligado não perde nada: as preferências e as cópias antigas continuam abrindo, e essa parte é ignorada.
- **A contagem de dias é automática.** A próxima festa aparece sempre em Hoje. A do santo de devoção aparece no menu o ano todo e em Hoje quando falta um mês, para não ocupar a tela à toa.
- **A festa do santo de devoção conta pela data própria,** mesmo quando o domingo a impede naquele ano. Se a Igreja a transfere para um dia próximo, como São José em 2028, vale a data transferida.

## Leitura

- **A Bíblia fica na tela Hoje, ao lado do Evangelho, e não no rodapé.** O rodapé já tem cinco abas, e uma sexta apertaria todas nos celulares estreitos e na letra maior. O quadro abre sempre a lista de livros, que já oferece continuar de onde a pessoa parou.
- **A linha de leitura sai do `scroll-margin-top` do próprio trecho.** Um número fixo gravaria o versículo anterior em celulares com barra de status alta.
- **A Bíblia é preparada para a busca livro por livro,** para a tela não travar. O trecho com a palavra marcada só é montado para o que aparece: uma palavra comum acha milhares.
- **`moveBibleStop` devolve o mesmo objeto quando a parada não mudou,** para não gravar nem mandar cópia à toa.
- **O número 1 da Bíblia fica invisível por cima da letra capitular,** para o primeiro versículo também poder ser escolhido.
- **As citações do lecionário seguem a numeração da Neovulgata,** e a Ave-Maria segue a dela. A conversão está em `src/missal/readings/numbering.ts`.
- **Isaías 41,6-7 está dentro de Isaías 40,19,** como nesta tradução, com o número entre parênteses.

## Som

- **O elemento de áudio só nasce no primeiro toque da pessoa.** Pausar ou trocar de faixa antes de começar rejeita com `AbortError`, que não é falha.
- **Rede ruim pode prender o carregamento sem dar erro.** Depois de um limite de tempo, ele vira falha, para a pessoa poder tentar de novo.
- **A tela bloqueada só mostra a barra de tempo** se souber a duração, a posição e que dá para buscar. O plugin ignora uma posição igual à última que recebeu.
- **Os plugins do Capacitor são devolvidos dentro de um objeto.** A ponte responde a qualquer nome, até `then`, e uma promessa que devolvesse o plugin o tomaria por outra promessa.
- **O relógio da música fica fora do contexto,** para o app inteiro não ser desenhado de novo a cada instante.

## Novenas

- **O dia é o do calendário, não o de quantas vezes se rezou.** Quem pula um dia abre no dia de hoje. Não há aviso de falta nem sequência a perder.
- **O dia de hoje só abre o símbolo depois do Amém** (`prayedOn`). Os dias passados aparecem abertos, rezados ou não: o cordão mostra o caminho, não cobra.
- **Só a Novena de Natal se prende à data** (`soNaEpoca`): cada noite tem a sua antífona. Quem entra no dia 20 reza a do dia 20. Fora do tempo, só se marca para o próximo dia 16. As outras começam no primeiro dia, em qualquer época.
- **`src/novenas/length.ts` fica fora dos dados** para que `src/storage` saiba a duração sem depender dos textos das novenas.
- **Quando a novena repete uma oração, só as repetidas viram símbolo no cordão.** As 24 rosas de Santa Teresinha são os 24 Glórias; as outras orações são contas lisas.
- **As pinturas novas ficam em `public/imagens/novenas`,** preparadas por `scripts/rostos/colecao.py`. O foco automático procura rostos e erra em flores e objetos: esses vão em `focos-novenas.json`.
- **A página tem três partes, a história, o sinal e a oração,** para não virar uma tela sem fim. Na oração só aparecem os textos próprios da novena: ninguém precisa ler de novo o Pai-Nosso ali.
- **O texto de cada novena vem de um livro ou de quem a guarda, e as mudanças ficam ditas nas fontes.** O que o livro manda escolher na hora ("diga aqui a graça") vira uma pausa na oração guiada: é a linha entre parênteses.
- **Novena e santo levam um ao outro.** A novena mostra os seus santos logo abaixo da capa, e o santo tem "Rezar a novena" na capa e no fim da história. O laço fica em `santos`, no arquivo da novena, e cada santo leva a uma novena só.
- **A Novena da Divina Misericórdia foi traduzida do polonês para o app.** O Terço da Misericórdia está como o povo o sabe de cor.

## Páginas de oração

- **O texto vem logo depois da pintura.** Antes havia uma tela e meia de explicação em caixas até a primeira palavra da oração. Quem abre o Pai-Nosso quer rezar; o porquê espera embaixo.
- **Uma língua por vez.** Português e latim intercalados dobravam o tamanho e cansavam a leitura. No latim, o português vai menor, embaixo de cada verso. A escolha vale para todas as orações e fica separada da língua do terço.
- **As datas só viram linha do tempo quando são duas ou mais.** Uma data sozinha continua na frase.
- **O número do salmo fica na etiqueta,** e a explicação das duas numerações aparece uma vez, em "De onde vem". Na lista, repetida em cada salmo, ela escondia o que o salmo diz.
- **A busca mostra lista simples, sem pinturas:** quem procura já sabe o que quer, e o resumo ajuda a escolher.
- **Os mistérios de hoje não têm o botão "Rezar estes cinco mistérios".** Seria o mesmo "Rezar o terço" do alto da tela.

## Missa tridentina

- **A aba tem uma coisa principal, acompanhar a Missa.** O resto são assuntos que abrem em página própria. Antes eram duas caixas com doze linhas iguais.
- **Acompanhar mostra uma parte por tela,** para usar dentro da Igreja: o que acontece, a posição do corpo e as respostas, com o latim em cima e o português embaixo. A tela não apaga e guarda onde a pessoa parou.
- **O calendário de 1962 saiu do topo.** Quem chega pela primeira vez quer saber o que é, não que dia é. Ele ficou no último assunto, com a data de hoje já na linha da lista.
- **Os textos dizem por que ela é importante sem comparar com a Missa de hoje.** É a mesma Missa, e o app não entra em disputa de ritos.

## Conta e cópia

- **Falta qualquer valor de configuração, nada aparece.** No iPhone a conta espera o "Entrar com a Apple", que a loja exige.
- **O aparelho lembra de quem são as anotações,** mesmo depois de sair ou de apagar a conta. Antes de juntar com as de outra pessoa, o app pergunta.
- **O que se estragou no aparelho volta vazio.** Antes de enviar, o app traz o da conta, para o vazio não ir por cima dele. O texto estragado não vai para a nuvem.
- **A hora em que a cópia foi feita serve de assinatura.** Se a resposta de um envio se perder, ela diz que a cópia de lá saiu daqui e não há nada a misturar.
- **Os pedidos levam o login da sessão que está na tela.** Enquanto a pessoa troca de conta, nada da primeira pode ir para a segunda.
- **O Firebase recusa apagar a conta de quem entrou há mais de cinco minutos.** Por isso às vezes é preciso entrar de novo. Primeiro sai o que está no servidor, depois o login: se a segunda parte falhar, dá para repetir.
- **Apagar, salvar o perfil e sair acontecem um de cada vez** (`inTurn.ts`), e cada passo confere de novo de quem é o login do aparelho. O Firebase apaga quem estiver dentro naquele instante: sem isso, sair no meio e deixar outra pessoa entrar apagaria a conta dela. Entrar fica fora da fila, porque uma janela do Google que nunca responde travaria tudo.
- **Quem entra de novo para apagar e usa outra conta fica fora das duas.** Nada é apagado, e a tela de entrada diz por quê.
- **O que falta apagar fica lembrado por pessoa** (`conta-a-apagar`), mesmo depois de sair: quem volta encontra "Falta apagar o login", ou a recusa pela idade, e não o formulário de conta nova.
- **Quem pede para trocar a senha não fica sabendo se existe conta com aquele e-mail.**
- **As pessoas por quem se reza nunca saem do aparelho,** nem na cópia, nem no arquivo.
- **A conta e o mural de mentira só entram em `vite build --mode simulada`,** que vai para `dist-simulada`. `e2e/nuvem/pacote.e2e.ts` confere que nada disso chega ao pacote do celular.

## Mural

- **Pedido sem nome é sem nome em tudo.** Quem o fez aparece como "Quem pediu" ao comentar nele. Bloquear um pedido sem nome esconde só aquele pedido, e bloquear pelo nome não esconde os pedidos sem nome da pessoa: senão bastaria bloquear e ver o que sumiu.
- **Suspender não apaga os outros pedidos sem nome da pessoa.** Se sumissem na mesma hora, diriam de quem eram.
- **Os rascunhos ficam só na memória,** por conta e por pedido. Guardam também a escolha de pedir sem o nome.
- **Reagir e desfazer com a rede ruim:** se o envio falha e a pessoa já mudou de ideia, o último toque ainda é enviado.
- **A folha de ajuda aparece antes de publicar um pedido que soa como socorro.** Ela não impede: quem quiser publica.

## Servidor

- **`marks` sobrevive à conta apagada.** Guarda um código com chave no lugar do uid. A lápide dura uma hora, o tempo que vale um token do Firebase, para o de uma conta apagada não recriar o perfil. Depois da faxina, sobra só a suspensão.
- **O código do e-mail existe só para quem foi suspenso,** e só o do primeiro e-mail confirmado. Um endereço alheio, posto depois, deixaria outra pessoa de fora.
- **Os limites contam o que foi feito, não o que está no ar.** Apagar não devolve a vez. Conferir e somar são um comando só, para dois pedidos ao mesmo tempo não passarem juntos.
- **Um `kid` desconhecido não busca as chaves do Google de novo.** Seria um jeito de nos fazer bater lá sem parar.
- **O tamanho do corpo é contado enquanto se lê.** `Content-Length` pode faltar ou mentir.
- **Só entram Google e e-mail com senha,** conferidos no token. Sem isso, um login anônimo ligado por engano criaria contas em massa.
- **O `CROSS JOIN` das intenções é de propósito:** obriga o banco a começar por elas, pelo índice, sem varrer a tabela de pessoas.
- **Os registros não levam endereço, corpo nem token.** As mensagens do D1 citam tabela e coluna, nunca o valor.
- **Os testes terminam em `.teste.ts`** para o `npm test` da raiz não os abrir.

## Cantos litúrgicos

- **Só entra gravação de coro ou de conjunto vocal.** As primeiras eram de uma voz só, gravadas em casa, e destoavam do app. Trocar por outra pior é pior do que ter menos cantos.
- **Todas as gravações ficam no mesmo volume** (cerca de -20 LUFS), para ninguém levar susto ao passar de um canto para outro. Ficam em estéreo: as de coro perdem corpo em mono.
- **O que é de compositor vivo não vai dentro do app.** Marco Frisina abre no YouTube, nas gravações que a editora Paoline pôs lá, sem cópia do áudio.
- **O grupo do dia já vem aberto na lista,** e os outros ficam fechados, para a tela não virar um catálogo.

## Terço, Rosário e novena no Aprender

- **O terço e o Rosário ficam na mesma tela,** porque um é parte do outro. O Rosário inteiro são os quatro terços, e cada um pode ser rezado em qualquer dia: a ordem da semana é sugestão (*Rosarium Virginis Mariae*, 38). A explicação, que ficava escondida na ajuda das Orações, passou para lá.
- **Escolher um terço pela lista começa do início,** mesmo que outro esteja parado no meio. Quem quer continuar usa "Continuar de onde parou".
- **O Terço do Aprender abre a tela de rezar.** Havia ali outro terço, passado conta por conta à mão, sem voz e sem guardar onde a pessoa parou. O passo a passo está na própria tela do terço.
- **"O que é uma novena" fica só no Aprender.** O mesmo texto aparecia também na ajuda das Orações.

## A Santa Missa

- **A explicação parte por parte fica só no Aprender.** O Missário tinha a mesma lista, com os mesmos textos e sem a animação. Ele cuida do dia: leituras, Missa tridentina e caderno.
- **Botões e títulos dizem "a Santa Missa"; os textos corridos dizem "a Missa".** Nos textos a palavra se repete muito, e alguns já têm voz gravada. Missa com nome próprio (do Galo, tridentina) e o que é fala da pessoa ("Nunca fui à Missa") ficam como estão.
