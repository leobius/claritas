# Conteúdo do app (Play Console → Política e programas → Conteúdo do app)

O lançamento é **sem a conta e o mural** (decidido em 28/12/2026). As respostas abaixo são para essa versão.

Só é preciso antes da produção. Os nomes das perguntas podem mudar um pouco. Onde está **leitura minha**, a resposta depende de interpretação: confira a pergunta na tela.

1. **Política de privacidade:** `https://leobius.com.br/claritas/privacidade`. Dentro do app: Ajustes → Sobre.
2. **Anúncios:** não.
3. **Acesso ao app:** todas as funcionalidades estão disponíveis sem restrições. Não há login.
4. **Classificação do conteúdo (IARC):** e-mail `contato@leobius.com.br`, categoria "Todos os outros tipos de app". Responda **não** para linguagem imprópria, substâncias, apostas, interação entre usuários, localização e compras. O app não tem conversa nem perfil: Rezar junto só prepara um link para a pessoa mandar por outro aplicativo. Se perguntar sobre temas sensíveis, há textos sóbrios sobre luto, vício, abuso e tristeza, sempre com telefones de ajuda (CVV 188, Disque 100). Se perguntar sobre violência, há pinturas e relatos históricos de martírio e a Crucifixão, sem violência realista nem interativa (**leitura minha**).
5. **Público-alvo:** 13 a 15, 16 a 17 e 18 ou mais. Não marque faixas abaixo de 13: isso leva o app para a política de Famílias.
6. **Segurança dos dados:** o app coleta ou compartilha dados? **Não.** Nome, caderno, salvos, novenas, santos já lidos, o que a pessoa marca nas telas das festas, nomes por quem a pessoa reza, a paróquia escolhida com horários, fotos e anotações, os horários dos lembretes de oração, o que os avós contaram, os combinados de Rezar junto, os nomes do Rosário Vivo, o ponto em que a pessoa parou e preferências ficam só no aparelho. O convite de Rezar junto é um link que a própria pessoa manda pelo aplicativo que escolher (ação iniciada por ela, que a Play não conta como compartilhamento); os dados vão depois do `#` e não chegam ao nosso site. A localização aproximada só é lida quando a pessoa toca em "Igrejas perto de mim", é usada dentro do aparelho e não é guardada nem enviada (para a Play, dado que não sai do aparelho não é coleta), e o backup automático do Android está desligado para o app. O app não tem servidor, conta, anúncios nem análise de uso.
7. **Apps de saúde:** nenhum recurso de saúde. Os telefones de ajuda são só indicação de serviço público.
8. **Recursos financeiros:** nenhum.
9. **App governamental:** não.
10. **App de notícias:** não.
11. **ID de publicidade:** não usa.
12. **Serviço em primeiro plano:** tipo **reprodução de mídia**.
    - Descrição: "Mantém o canto litúrgico e a história do santo tocando quando a pessoa sai do app ou apaga a tela, com os controles na notificação. Começa só quando ela toca em Ouvir e termina quando ela pausa ou fecha."
    - Vídeo: a Play pede um link. Grave a tela: abrir o menu → Cantos litúrgicos, tocar num canto, sair do app, mostrar o controle na notificação e pausar. Suba no YouTube como "não listado".

## Quando a conta e o mural forem ligados

As respostas de cima valem enquanto a versão enviada não tiver `VITE_API_URL` nem `VITE_FIREBASE_*`. Na primeira versão com conta, mude **antes** de enviar:

1. **Política de privacidade:** contar a conta, a cópia e o mural; que os dados ficam nos Estados Unidos (Cloudflare e Google); que cópias de segurança podem guardar o que foi apagado por até 7 dias na Cloudflare e 180 no Google; que, de quem foi suspenso do mural, fica depois da exclusão só um código da conta e do e-mail, que não se lê de volta, para a suspensão continuar valendo; e como pedir a exclusão.
3. **Acesso ao app:** parte do app pede login. Dar um e-mail e uma senha de teste para quem revisa.
4. **Classificação do conteúdo:** interação entre usuários, **sim**; troca de conteúdo entre usuários, **sim**, com denúncia, bloqueio e moderação.
5. **Público-alvo:** a conta é para 16 anos ou mais (`MIN_AGE`); o resto do app continua de 13 em diante. Conferir com um advogado antes de baixar essa idade: a lei brasileira de proteção de crianças e adolescentes na internet pede cuidado a mais (**leitura minha**).
6. **Segurança dos dados:** coleta, **sim**, opcional e ligada à pessoa: nome, e-mail, conteúdo escrito pela pessoa e identificador da conta. A data de nascimento só é conferida, não fica guardada. Uso: funcionamento do app e gestão da conta. Dados cifrados no caminho, **sim**. A pessoa pode pedir a exclusão, **sim**: no app e em `<endereço do servidor>/apagar-conta`.
13. **Conteúdo gerado por usuários:** a Play exige regras aceitas antes de escrever, denúncia e bloqueio dentro do app e resposta às denúncias. As três coisas existem.
