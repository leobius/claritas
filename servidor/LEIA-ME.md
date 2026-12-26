# Servidor da Claritas

Guarda a conta, a cópia do caderno na nuvem e o mural de intenções. É um programa no Cloudflare Workers com um banco D1; quem cuida do login (Google, e-mail e senha) é o Firebase. O que o app e o servidor dizem um ao outro está em [`src/cloud/contract.ts`](../src/cloud/contract.ts).

Começa nos planos grátis, que recusam em vez de cobrar quando o limite acaba. No Cloudflare são 100 mil pedidos por dia, 5 milhões de linhas lidas e 100 mil escritas por dia, e 500 MB de banco. O que enche primeiro é o banco: com cópias de 50 KB em média, cabem umas 10 mil pessoas. O primeiro plano pago custa US$ 5 por mês.

## Antes de publicar

- Troque em `wrangler.toml` os três valores marcados com **TROCAR**. Os que estão lá são falsos de propósito.
- Nenhum deles é segredo. Os segredos são dois, a chave dos códigos (passo 3) e a lista de quem modera (passo 5). Eles se gravam com um comando e nunca entram no repositório.

## 1. Criar o projeto no Firebase

Os nomes dos menus mudam de tempos em tempos; aqui estão os de dezembro de 2026, em inglês, como na documentação.

1. Abra <https://console.firebase.google.com>, **Criar um projeto**, nome `Claritas`. O Google Analytics pode ficar desligado. Anote o **ID do projeto** (algo como `claritas-1a2b3`).
2. **Security → Authentication → Sign-in method**: ligue **Google** (peça o nome público `Claritas` e o seu e-mail de suporte) e **Email/Password**. Não ligue o link por e-mail nem o login anônimo.
3. **Authentication → Templates**: escolha o idioma português, para os e-mails de confirmar o endereço e de trocar a senha.
4. **Settings → General → Your apps → Web** (`</>`): registre `Claritas web`. Anote `apiKey` e `appId`.
5. No mesmo lugar, **Android**: pacote `com.leobius.claritas`. Faça agora o passo 2.

## 2. SHA-1 e google-services.json

Sem isto, entrar com o Google falha no celular. São três impressões digitais, todas postas em **Settings → General → Your apps → Android → SHA certificate fingerprints**.

**Da chave de envio** (a que assina o que vai para a Play):

```bash
(
  set -a; . ~/.local/share/claritas-tools/signing/signing.env; set +a
  ~/.local/share/clarice-tools/jdk21/bin/keytool -list -v -keystore "$CLARITAS_KEYSTORE_FILE" -alias "$CLARITAS_KEY_ALIAS" -storepass:env CLARITAS_KEYSTORE_PASSWORD | grep SHA1
)
```

**Da chave da Play** (a que assina o que as pessoas instalam). É a que mais se esquece: sem ela o login funciona no seu teste e falha para quem instala pela loja. Na Play Console, abra a Claritas e procure **Assinatura de apps do Google Play** (**Protected with Play → Play Store protection → Manage Play app signing**). Copie o SHA-1 de **App signing key**. Se aparecer mais de uma chave ali, cadastre todas.

**Da chave de teste** (APK de depuração deste computador):

```bash
~/.local/share/clarice-tools/jdk21/bin/keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android | grep SHA1
```

Só depois das três, na mesma tela, baixe o **google-services.json** e ponha em `android/app/google-services.json`. Se acrescentar um SHA-1 mais tarde, baixe o arquivo de novo. O git o ignora de propósito.

## 3. Publicar no Cloudflare

Crie a conta grátis em <https://dash.cloudflare.com> e confirme o e-mail. Depois, nesta pasta:

```bash
cd servidor
npm install
npx wrangler login
npx wrangler d1 create claritas --location enam
```

`enam` é o leste dos Estados Unidos: o D1 não tem a América do Sul. O comando mostra um `database_id`. Se perguntar se pode mexer na configuração, diga que não.

Em `wrangler.toml`, troque:

| Onde | Por |
| --- | --- |
| `database_id` | o que o comando mostrou |
| `FIREBASE_PROJECT_ID` | o ID do projeto (passo 1.1) |
| `FIREBASE_WEB_API_KEY` | o `apiKey` do app web (passo 1.4) |

```bash
npm run publicar
```

Ele confere os tipos, roda os testes, cria as tabelas e publica. Na primeira vez pede para escolher o seu endereço em `workers.dev` e, no fim, mostra o do servidor, como `https://claritas-servidor.SEU-NOME.workers.dev`.

Grave a chave dos códigos, **uma vez só**:

```bash
openssl rand -base64 32 | npx wrangler secret put UID_HMAC_KEY
```

Sem ela, ninguém consegue criar conta. Se um dia ela for trocada, quem já tem conta não perde nada, mas quem foi suspenso e apagou a conta deixa de ser reconhecido, pela conta e pelo e-mail.

Confira:

```bash
curl https://claritas-servidor.SEU-NOME.workers.dev/eu
```

A resposta certa é `{"erro":"sem-conta"}`.

## 4. Ligar as pontas

1. **Firebase → Authentication → Settings → Authorized domains**: acrescente `claritas-servidor.SEU-NOME.workers.dev`. Sem isso, a página de apagar a conta não abre a janela do Google.
2. **Página de apagar a conta**: abra `https://claritas-servidor.SEU-NOME.workers.dev/apagar-conta`, crie uma conta de teste e apague-a até o fim, com o Google e com senha.
3. **Play Console → Conteúdo do app → Segurança dos dados**: ponha esse endereço como link para excluir a conta e refaça as respostas, porque agora o app guarda dados fora do aparelho.
4. **No app**, os valores que `src/cloud/config.ts` lê: `VITE_API_URL` (o endereço do servidor), `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN` (`ID-DO-PROJETO.firebaseapp.com`), `VITE_FIREBASE_PROJECT_ID` e `VITE_FIREBASE_APP_ID`. Para compilar neste computador, eles vão no `.env` da raiz, que o git ignora.
5. **No GitHub**, para o app que sai pelo Actions, em Settings → Secrets and variables → Actions: os mesmos cinco valores na aba **Variables** e, na aba **Secrets**, `GOOGLE_SERVICES_JSON_BASE64`, que é a saída de `base64 -w0 android/app/google-services.json`. Com tudo vazio, a versão sai sem conta, como hoje; pela metade, o envio para e diz o que falta.

## 5. Quem modera

A pessoa entra no app e cria a conta. Em **Firebase → Authentication → Users**, copie o **User UID** dela. Depois:

```bash
npx wrangler secret put MODERATOR_UIDS
```

Cole os UIDs separados por vírgula. O comando troca a lista inteira: ponha sempre todos. Quem modera vê o nome de quem publicou sem nome; as regras de uso precisam dizer isso.

## No dia a dia

- **Mudou alguma coisa?** `npm run publicar`. Mudança no banco vai num arquivo novo em `migrations/`; nunca edite um que já foi publicado.
- **Contas novas por dia:** no máximo 500 (`MAX_NEW_PEOPLE_PER_DAY` em `wrangler.toml`), para ninguém criar contas em massa. Num dia de divulgação, aumente e publique; `0` fecha a porta.
- **Ver os erros:** `npx wrangler tail`. O registro diz a rota e o tipo do erro, nunca o texto, o nome ou o token.
- **Ver quem está suspenso e desfazer:**

  ```bash
  npx wrangler d1 execute claritas --remote --command "SELECT p.id, p.name FROM people p JOIN marks m ON m.uid_hmac = p.uid_hmac WHERE m.suspended_at IS NOT NULL"
  npx wrangler d1 execute claritas --remote --command "DELETE FROM marks WHERE uid_hmac IN (SELECT a.uid_hmac FROM marks a JOIN marks b ON a.uid_hmac = b.uid_hmac OR a.email_hmac = b.email_hmac JOIN people p ON p.uid_hmac = b.uid_hmac WHERE p.id = 'ID-DA-PESSOA')"
  ```

  O segundo comando tira a suspensão e todos os códigos guardados dela, o da conta e o do e-mail. Se ela já apagou a conta, peça que crie de novo com o mesmo e-mail: ela volta suspensa, aparece na lista, e aí o comando funciona.

  O pedido denunciado e o que ela assinava foram apagados e não voltam. O que ela publicou sem nome fica no ar até vencer ou ser denunciado: se sumisse na mesma hora, todos saberiam de quem era.
- **Alguém pediu por e-mail para apagar a conta:** ache o e-mail em **Firebase → Authentication → Users**, copie o UID, rode o comando abaixo e só então apague a pessoa no Firebase.

  ```bash
  npx wrangler d1 execute claritas --remote --command "DELETE FROM people WHERE firebase_uid = 'UID'"
  ```
- **Voltar o banco no tempo:** o D1 guarda 7 dias de histórico no plano grátis. Restaurar traz de volta também as contas apagadas nesse intervalo, que precisam ser apagadas outra vez.

## O que fica de quem apaga a conta

Só uma linha na tabela `marks`, com códigos no lugar dos dados (HMAC, feito com a chave do passo 3).

- **De qualquer conta,** até a faxina da madrugada seguinte: um código feito a partir do número da conta, com a hora em que ela foi apagada, para um token antigo não recriar o perfil, e as contagens do dia.
- **De uma conta suspensa,** enquanto durar a suspensão: só códigos feitos a partir da conta e do e-mail, que não mostram quem é a pessoa, e a data da suspensão, para ela não voltar com o mesmo e-mail. O código do e-mail só é gravado depois da suspensão, quando a pessoa abre o app ou apaga a conta. De quem nunca foi suspenso, ele não existe.

O e-mail em si nunca é guardado aqui. A página `/apagar-conta` diz isso, e a política de privacidade precisa dizer o mesmo.

## Mexer no código

O que cada rota faz e quem pode chamá-la está em `servidor/ROTAS.md`.

```bash
cp .dev.vars.example .dev.vars
npm run dev      # servidor no computador, com um banco só dele
npm test         # testes, com o banco de verdade do Workers em miniatura
npm run check    # tipos
```

- `src/auth`: confere o token do Firebase. `src/people`: perfil, idade e cópia. `src/wall`: mural, bloqueios, denúncias e moderação. `src/text`: arruma o texto e recusa link e telefone. `paginas`: a página de apagar a conta.
- Os testes terminam em `.teste.ts` para o `npm test` da raiz não os abrir.
- As regras do bloqueio estão em `src/wall/visibility.ts`: bloquear um pedido sem nome esconde só aquele pedido, senão o bloqueio serviria para descobrir de quem ele é.
