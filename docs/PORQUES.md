# Porquês

O código não leva comentários. As decisões que não se adivinham lendo o código ficam aqui, por assunto. Ao mudar uma delas, mude também esta página.

## Páginas e foco

- **As páginas da pilha ficam montadas em `<Activity>`.** Ao voltar para uma delas, os efeitos rodam de novo. O que só deve acontecer na chegada (rolar até o versículo, pôr o foco num campo) usa `useArrival` ou guarda que já foi feito. Sem isso, voltar joga a pessoa para o ponto de entrada.
- **`PickBar` vai direto no `body`** porque cobre a barra de abas, que fica fora do `main`. Ela recebe o foco ao abrir, porque está longe do trecho para quem ouve a tela, e o devolve ao fechar.
- **Com a letra enorme, os seletores quebram em linhas.** Uma opção escondida à direita ninguém acha.

## Leitura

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
