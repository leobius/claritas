import { env } from 'cloudflare:workers'
import { createScheduledController } from 'cloudflare:test'
import { describe, expect, it } from 'vitest'
import type { Comment, Profile, Reported } from '../../src/cloud/contract'
import guide from '../LEIA-ME.md?raw'
import worker from '../src/index'
import { emailHmacOf, hmacOf } from '../src/people/marks'
import { comment, countRows, join, joinModerator, type Member, phoneOf, publish, refused, setSpent, travelTo, VALID_PROFILE, wallOf } from './apoio/app'

const SECRET = 'segredo-de-teste'
const sweep = () => worker.scheduled(createScheduledController({ scheduledTime: new Date(), cron: '0 6 * * *' }), env)
const marks = async () => (await env.DB.prepare('SELECT * FROM marks').all<Record<string, unknown>>()).results
const enterAgain = (member: Member) => member.call<Profile>('PUT', '/eu', VALID_PROFILE)

async function liftSuspension(member: Member): Promise<void> {
  const [, sql = ''] = /--command "(DELETE FROM marks [^"]+)"/.exec(guide) ?? []
  await env.DB.prepare(sql.replace('ID-DA-PESSOA', member.id)).run()
}

async function suspend(moderator: Member, id: string): Promise<void> {
  const { status } = await moderator.call('POST', '/moderacao', { alvo: 'intencao', id, decisao: 'suspender' })
  if (status !== 204) throw new Error(`Não suspendeu: ${status}`)
}

describe('conta apagada', () => {
  it('não volta com o mesmo token na primeira hora, nem gasta vaga do dia', async () => {
    travelTo('2027-01-10T12:00:00Z')
    const ana = await join('Ana')
    await ana.call('DELETE', '/eu')
    travelTo('2027-01-10T12:59:59Z')
    const answer = await enterAgain(ana)
    expect([answer.status, answer.body]).toEqual([401, refused('sem-conta')])
    expect(await env.DB.prepare('SELECT new_people FROM daily_totals').first('new_people')).toBe(1)
    travelTo('2027-01-10T13:00:00Z')
    expect((await enterAgain(ana)).status).toBe(200)
  })

  it('voltar no mesmo dia não devolve a vez de publicar', async () => {
    travelTo('2027-01-10T12:00:00Z')
    const ana = await join('Ana')
    for (let count = 0; count < 3; count += 1) await publish(ana)
    await ana.call('DELETE', '/eu')
    travelTo('2027-01-10T14:00:00Z')
    await enterAgain(ana)
    expect((await ana.call('POST', '/intencoes', { texto: 'Mais uma', semNome: false })).body).toEqual(refused('muitos-pedidos'))
  })

  it('deixa só um código, que não diz de quem é, e a faxina seguinte o apaga', async () => {
    travelTo('2027-01-10T12:00:00Z')
    const ana = await join('Ana')
    await publish(ana)
    await ana.call('DELETE', '/eu')
    const [mark] = await marks()
    expect(mark).toMatchObject({ uid_hmac: await hmacOf('uid', ana.uid, SECRET), email_hmac: null, suspended_at: null, deleted_at: Date.now(), intentions_today: 1 })
    expect(JSON.stringify(mark)).not.toMatch(new RegExp(`${ana.uid}|${ana.id}|Ana`))
    travelTo('2027-01-10T12:30:00Z')
    await sweep()
    expect(await countRows('marks')).toBe(1)
    travelTo('2027-01-11T06:00:00Z')
    await sweep()
    expect(await Promise.all(['marks', 'daily_totals', 'people'].map(countRows))).toEqual([0, 0, 0])
  })

  it('o código depende do segredo, e sem ele ninguém entra', async () => {
    expect(await hmacOf('uid', 'uid-1', 'um')).not.toBe(await hmacOf('uid', 'uid-1', 'outro'))
    await expect(hmacOf('uid', 'uid-1', undefined)).rejects.toThrow('UID_HMAC_KEY')
  })
})

describe('suspensão', () => {
  it('continua depois de apagar a conta e criar de novo, e sobrevive à faxina sem levar mais nada', async () => {
    travelTo('2027-01-10T12:00:00Z')
    const [ana, clara] = [await join('Ana'), await joinModerator()]
    await suspend(clara, (await publish(ana)).id)
    await ana.call('DELETE', '/eu')
    travelTo('2027-01-12T06:00:00Z')
    await sweep()
    expect(await marks()).toEqual([
      { uid_hmac: await hmacOf('uid', ana.uid, SECRET), email_hmac: await emailHmacOf(`${ana.uid}@exemplo.com`, SECRET), suspended_at: Date.parse('2027-01-10T12:00:00Z'), deleted_at: null, usage_day: '', intentions_today: 0, comments_today: 0, writes_today: 0 },
    ])
    expect((await enterAgain(ana)).body).toMatchObject({ suspenso: true })
    expect((await ana.call('POST', '/intencoes', { texto: 'De novo', semNome: true })).body).toEqual(refused('suspenso'))
  })

  it('leva o alvo e o que é assinado, mas não os outros sem nome, que diriam de quem eram', async () => {
    const [ana, bia, clara] = [await join('Ana'), await join('Bia'), await joinModerator()]
    const [bad, hidden, signed, fromBia] = [await publish(ana, 'Pedido ruim', true), await publish(ana, 'Em segredo', true), await publish(ana), await publish(bia)]
    await comment(ana, hidden.id, 'Obrigada a todos')
    await comment(ana, fromBia.id, 'Assinado')
    await suspend(clara, bad.id)
    expect((await wallOf(bia)).toSorted()).toEqual([hidden.id, fromBia.id].toSorted())
    expect((await bia.call<Comment[]>('GET', `/intencoes/${hidden.id}/comentarios`)).body).toMatchObject([{ texto: 'Obrigada a todos', autor: null }])
    expect((await bia.call('GET', `/intencoes/${fromBia.id}/comentarios`)).body).toEqual([])
    expect((await ana.call('GET', `/intencoes/${signed.id}`)).status).toBe(404)
  })

  it('por um comentário sem nome, leva só ele e deixa o pedido', async () => {
    const [ana, bia, clara] = [await join('Ana'), await join('Bia'), await joinModerator()]
    const hidden = await publish(ana, 'Em segredo', true)
    const [bad, fine] = [await comment(ana, hidden.id, 'Comentário ruim'), await comment(ana, hidden.id, 'Obrigada a todos')]
    await clara.call('POST', '/moderacao', { alvo: 'comentario', id: bad.id, decisao: 'suspender' })
    expect(await wallOf(bia)).toEqual([hidden.id])
    expect((await bia.call<Comment[]>('GET', `/intencoes/${hidden.id}/comentarios`)).body.map(({ id }) => id)).toEqual([fine.id])
  })
})

describe('suspenso que volta com outro uid', () => {
  const withEmail = (email: string, email_verified = true) => ({ claims: { email, email_verified } })
  const isSuspended = async (member: Member) => (await member.call<Profile>('GET', '/eu')).body.suspenso
  const emailCodes = async () => (await marks()).map(({ email_hmac }) => email_hmac).filter((code) => code !== null)

  async function suspended(email: string): Promise<{ readonly ana: Member; readonly clara: Member }> {
    const [ana, clara] = [await join('Ana', 'uid-antigo', withEmail(email)), await joinModerator()]
    await suspend(clara, (await publish(ana)).id)
    return { ana, clara }
  }

  it.each(['GET', 'DELETE'])('é reconhecido pelo e-mail, gravado no %s /eu', async (method) => {
    const { ana } = await suspended('Ana@Exemplo.com')
    expect(await emailCodes()).toEqual([])
    await ana.call(method, '/eu')
    expect(await emailCodes()).toEqual([await emailHmacOf('ana@exemplo.com', SECRET)])
    expect(JSON.stringify(await marks())).not.toMatch(/exemplo/i)
    const back = await join('Outra', 'uid-novo', withEmail(' ana@exemplo.COM '))
    expect(await isSuspended(back)).toBe(true)
    expect((await back.call('POST', '/intencoes', { texto: 'De novo', semNome: true })).body).toEqual(refused('suspenso'))
    expect(await isSuspended(await join('Bia', 'uid-bia', withEmail('bia@exemplo.com')))).toBe(false)
  })

  it('de quem nunca foi suspenso, o e-mail não deixa código em momento nenhum', async () => {
    const ana = await join('Ana')
    await publish(ana)
    await ana.call('GET', '/eu')
    expect(await emailCodes()).toEqual([])
    await ana.call('DELETE', '/eu')
    expect([await countRows('marks'), await emailCodes()]).toEqual([1, []])
    await expect(env.DB.prepare("UPDATE marks SET email_hmac = 'x'").run()).rejects.toThrow('CHECK')
  })

  it('não serve para deixar outra pessoa de fora: vale só o primeiro e-mail, e só se confirmado', async () => {
    const { ana } = await suspended('ana@exemplo.com')
    await phoneOf(ana.uid, withEmail('vitima@exemplo.com', false)).call('GET', '/eu')
    expect(await emailCodes()).toEqual([])
    await ana.call('GET', '/eu')
    await phoneOf(ana.uid, withEmail('vitima@exemplo.com')).call('GET', '/eu')
    expect(await isSuspended(await join('Vítima', 'uid-vitima', withEmail('vitima@exemplo.com')))).toBe(false)
  })

  it('o fim da suspensão leva os códigos da conta e do e-mail, também os da conta antiga', async () => {
    const { ana, clara } = await suspended('ana@exemplo.com')
    const bia = await join('Bia')
    await suspend(clara, (await publish(bia)).id)
    await bia.call('GET', '/eu')
    await ana.call('DELETE', '/eu')
    const back = await join('Ana', 'uid-novo', withEmail('ana@exemplo.com'))
    await liftSuspension(back)
    expect(await isSuspended(back)).toBe(false)
    expect(await emailCodes()).toEqual([await emailHmacOf(`${bia.uid}@exemplo.com`, SECRET)])
    expect(await isSuspended(await join('Ana', 'uid-mais-novo', withEmail('ana@exemplo.com')))).toBe(false)
    expect(await isSuspended(bia)).toBe(true)
  })

  it('o código do e-mail nunca se confunde com o do uid', async () => {
    expect(await hmacOf('email', 'igual', SECRET)).not.toBe(await hmacOf('uid', 'igual', SECRET))
  })
})

describe('contas em massa', () => {
  it('fecha a porta no teto do dia e abre no dia seguinte, sem atrapalhar quem já entrou', async () => {
    travelTo('2027-01-10T12:00:00Z')
    const ana = await join('Ana')
    await env.DB.prepare('UPDATE daily_totals SET new_people = 499').run()
    const answers = await Promise.all(['uid-b', 'uid-c', 'uid-d'].map((uid) => phoneOf(uid).call('PUT', '/eu', VALID_PROFILE)))
    expect(answers.map(({ status }) => status).toSorted()).toEqual([200, 503, 503])
    expect(answers.find(({ status }) => status === 503)?.body).toEqual(refused('lotado'))
    expect((await ana.call('PUT', '/eu', { nome: 'Ana Clara' })).status).toBe(200)
    travelTo('2027-01-11T03:00:00Z')
    await join('Eva')
  })

  it('sem confirmar o e-mail, a conta funciona, mas não publica nem comenta', async () => {
    const [ana, eva] = [await join('Ana'), await join('Eva', undefined, { claims: { email_verified: false } })]
    const { id } = await publish(ana)
    const writes = [await eva.call('POST', '/intencoes', { texto: 'Rezem por mim', semNome: false }), await eva.call('POST', `/intencoes/${id}/comentarios`, { texto: 'Rezei' })]
    for (const { status, body } of writes) expect([status, body]).toEqual([403, refused('email-nao-confirmado')])
    expect((await eva.call('PUT', '/copia', { base: 0, dados: '{}' })).status).toBe(200)
    expect((await eva.call('PUT', `/intencoes/${id}/reacoes/rezei`)).status).toBe(200)
  })

  it('não aceita como confirmado o que não é um sim', async () => {
    const eva = await join('Eva', undefined, { claims: { email_verified: 'true' } })
    expect((await eva.call('POST', '/intencoes', { texto: 'Rezem por mim', semNome: false })).body).toEqual(refused('email-nao-confirmado'))
  })
})

describe('gravações por dia', () => {
  it('soma tudo o que grava, e no fim ainda dá para ler, publicar, apagar o próprio pedido e apagar a conta', async () => {
    travelTo('2027-01-10T12:00:00Z')
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const [fromAna, fromBia] = [await publish(ana), await publish(bia)]
    const all: readonly (readonly [string, string, unknown?])[] = [
      ['PUT', `/intencoes/${fromBia.id}/reacoes/rezei`],
      ['DELETE', `/intencoes/${fromBia.id}/reacoes/rezei`],
      ['PUT', '/copia', { base: 0, dados: '{}' }],
      ['PUT', '/bloqueios', { alvo: 'intencao', id: fromBia.id }],
      ['POST', '/denuncias', { alvo: 'intencao', id: fromBia.id, razao: 'outro' }],
      ['PUT', '/eu', { nome: 'Ana Clara' }],
    ]
    await setSpent('writes_today', 294)
    for (const [method, path, body] of all) expect((await ana.call(method, path, body)).status, `${method} ${path}`).toBeLessThan(300)
    for (const [method, path, body] of all) expect((await ana.call(method, path, body)).body, `${method} ${path}`).toEqual(refused('muitos-pedidos'))
    expect((await ana.call('GET', '/intencoes')).status).toBe(200)
    await publish(ana)
    expect((await ana.call('DELETE', `/intencoes/${fromAna.id}`)).status).toBe(204)
    expect((await ana.call('DELETE', '/eu')).status).toBe(204)
  })
})

describe('fila da moderação', () => {
  it('põe o perigo na frente, mesmo com menos denúncias', async () => {
    const [ana, bia, caio, clara] = [await join('Ana'), await join('Bia'), await join('Caio'), await joinModerator()]
    const [popular, urgent] = [await publish(ana, 'Duas denúncias'), await publish(ana, 'Uma, de perigo')]
    const spoken = await comment(ana, popular.id, 'Uma, de ofensa')
    const denounce = (who: Member, alvo: string, id: string, razao: string) => who.call('POST', '/denuncias', { alvo, id, razao })
    await denounce(bia, 'comentario', spoken.id, 'ofensa')
    await denounce(bia, 'intencao', popular.id, 'golpe')
    await denounce(caio, 'intencao', popular.id, 'golpe')
    await denounce(bia, 'intencao', urgent.id, 'perigo')
    expect((await clara.call<Reported[]>('GET', '/moderacao')).body.map(({ id }) => id)).toEqual([urgent.id, popular.id, spoken.id])
  })
})
