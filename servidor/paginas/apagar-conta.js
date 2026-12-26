const FIREBASE = 'https://www.gstatic.com/firebasejs/13.5.1'
const NO_SERVICE = 'Não foi possível abrir a entrada agora. Tente mais tarde ou escreva para contato@leobius.com.br.'
const MESSAGES = {
  'auth/invalid-credential': 'E-mail ou senha não conferem.',
  'auth/wrong-password': 'E-mail ou senha não conferem.',
  'auth/user-not-found': 'E-mail ou senha não conferem.',
  'auth/invalid-email': 'Confira o e-mail.',
  'auth/missing-email': 'Escreva o e-mail da conta primeiro.',
  'auth/too-many-requests': 'Muitas tentativas. Espere alguns minutos.',
  'auth/network-request-failed': 'Sem conexão. Tente de novo.',
  'auth/popup-blocked': 'O navegador bloqueou a janela do Google. Permita a janela e tente de novo.',
  'auth/popup-closed-by-user': 'A janela do Google foi fechada antes de terminar.',
  'auth/cancelled-popup-request': '',
  'auth/requires-recent-login': 'O que estava guardado já foi apagado. Falta o e-mail: entre de novo e toque em apagar para terminar.',
}

const byId = (id) => document.getElementById(id)
const buttons = [...document.querySelectorAll('button')]

function say(text) {
  byId('aviso').textContent = text
}

function show(user) {
  byId('entrar').hidden = user !== null
  byId('confirmar').hidden = user === null
  byId('quem').textContent = user?.email ?? 'esta conta'
}

function setBusy(isBusy) {
  for (const button of buttons) button.disabled = isBusy
}

async function attempt(step) {
  setBusy(true)
  say('')
  try {
    await step()
  } catch (error) {
    if (error?.code === 'auth/requires-recent-login') show(null)
    say(MESSAGES[error?.code] ?? 'Algo deu errado. Tente de novo: repetir não faz mal.')
  } finally {
    setBusy(false)
  }
}

async function openFirebase() {
  const [{ initializeApp }, auth, reply] = await Promise.all([
    import(`${FIREBASE}/firebase-app.js`),
    import(`${FIREBASE}/firebase-auth.js`),
    fetch('/apagar-conta/config'),
  ])
  if (!reply.ok) throw new Error('sem configuração')
  const session = auth.initializeAuth(initializeApp(await reply.json()), {
    persistence: auth.inMemoryPersistence,
    popupRedirectResolver: auth.browserPopupRedirectResolver,
  })
  session.languageCode = 'pt-BR'
  return { auth, session }
}

async function deleteEverything({ auth, session }) {
  const user = session.currentUser
  const reply = await fetch('/eu', { method: 'DELETE', headers: { Authorization: `Bearer ${await user.getIdToken()}` } })
  if (!reply.ok) throw new Error('o servidor não apagou')
  await auth.deleteUser(user)
  byId('confirmar').hidden = true
  say('Pronto. A conta e tudo o que estava nela foram apagados.')
}

function connect({ auth, session }) {
  const enter = (step) => attempt(async () => show((await step()).user))

  byId('google').addEventListener('click', () => enter(() => auth.signInWithPopup(session, new auth.GoogleAuthProvider())))
  byId('senha').addEventListener('submit', (event) => {
    event.preventDefault()
    enter(() => auth.signInWithEmailAndPassword(session, byId('email').value.trim(), byId('palavra').value))
  })
  byId('esqueci').addEventListener('click', () =>
    attempt(async () => {
      await auth.sendPasswordResetEmail(session, byId('email').value.trim())
      say('Se houver uma conta com esse e-mail, enviamos o link para trocar a senha.')
    }),
  )
  byId('desistir').addEventListener('click', () =>
    attempt(async () => {
      await auth.signOut(session)
      show(null)
      say('Nada foi apagado.')
    }),
  )
  byId('apagar').addEventListener('click', () => attempt(() => deleteEverything({ auth, session })))
}

setBusy(true)
openFirebase()
  .then((firebase) => {
    connect(firebase)
    setBusy(false)
  })
  .catch(() => say(NO_SERVICE))
