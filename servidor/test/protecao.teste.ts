import { describe, expect, it } from 'vitest'
import type { Block, Comment, IntentionPage, Reported } from '../../src/cloud/contract'
import { comment, join, joinModerator, type Member, publish, refused, wallOf } from './apoio/app'

const blocksOf = async (member: Member) => (await member.call<Block[]>('GET', '/bloqueios')).body
const commentsFor = async (member: Member, id: string) => (await member.call<Comment[]>('GET', `/intencoes/${id}/comentarios`)).body.map(({ texto }) => texto)

describe('pedido sem nome', () => {
  it('não mostra nome nem id de quem publicou, nem para a própria pessoa', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const { id } = await publish(ana, 'Rezem por mim, tenho vergonha', true)
    for (const reader of [ana, bia]) {
      const answers = [await reader.call('GET', '/intencoes'), await reader.call('GET', `/intencoes/${id}`)]
      expect(JSON.stringify(answers.map(({ body }) => body))).not.toMatch(new RegExp(`${ana.id}|Ana|${ana.uid}`))
    }
    expect((await bia.call<IntentionPage>('GET', '/intencoes')).body.itens[0]).toMatchObject({ autor: null, minha: false })
  })

  it('no bloqueio também não: nem nome, nem id', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const { id } = await publish(ana, 'Rezem por mim', true)
    const answer = await bia.call('PUT', '/bloqueios', { alvo: 'intencao', id })
    expect([answer.status, answer.body]).toEqual([204, null])
    const blocks = await blocksOf(bia)
    expect(blocks).toEqual([{ id: expect.any(String), nome: null, desde: expect.any(String) }])
    expect(blocks[0]!.id).not.toBe(ana.id)
  })

  it('bloquear não serve para descobrir de quem é', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const [signed, hidden, alsoHidden] = [await publish(ana), await publish(ana, 'Em segredo', true), await publish(ana, 'Outro segredo', true)]
    const [thanks, spoken] = [await comment(ana, hidden.id, 'Obrigada a todos'), await comment(ana, (await publish(bia)).id, 'Da Ana')]
    const wall = async () => (await wallOf(bia, '?de=todas')).filter((id) => [signed.id, hidden.id, alsoHidden.id].includes(id)).toSorted()
    const undo = async () => bia.call('DELETE', `/bloqueios/${(await blocksOf(bia))[0]!.id}`)

    for (const input of [{ alvo: 'intencao', id: hidden.id }, { alvo: 'comentario', id: thanks.id }]) {
      await bia.call('PUT', '/bloqueios', input)
      expect(await wall(), input.alvo).toEqual([signed.id, alsoHidden.id].toSorted())
      expect((await blocksOf(bia)).map(({ nome }) => nome), input.alvo).toEqual([null])
      await undo()
    }
    for (const input of [{ alvo: 'intencao', id: signed.id }, { alvo: 'comentario', id: spoken.id }]) {
      await bia.call('PUT', '/bloqueios', input)
      expect(await wall(), input.alvo).toEqual([hidden.id, alsoHidden.id].toSorted())
      expect(await commentsFor(bia, hidden.id), input.alvo).toEqual(['Obrigada a todos'])
      await undo()
    }
    expect(await wall()).toHaveLength(3)
  })

  it('quem pediu comenta sem nome no próprio pedido, e com nome nos outros', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const [hidden, signed, fromBia] = [await publish(ana, 'Em segredo', true), await publish(ana), await publish(bia, 'Também em segredo', true)]
    const thanks = await comment(ana, hidden.id, 'Obrigada a todos')
    expect(thanks).toMatchObject({ autor: null, meu: true })
    await comment(bia, hidden.id, 'Estou rezando')
    for (const reader of [ana, bia]) {
      const { body } = await reader.call<Comment[]>('GET', `/intencoes/${hidden.id}/comentarios`)
      const mine = reader === ana
      expect(body.find(({ id }) => id === thanks.id)).toEqual({ ...thanks, meu: mine })
      expect(JSON.stringify(body)).not.toMatch(new RegExp(`${ana.id}|Ana`))
      expect(body.find(({ texto }) => texto === 'Estou rezando')).toMatchObject({ autor: { id: bia.id, nome: 'Bia' }, meu: !mine })
    }
    for (const { id } of [signed, fromBia]) expect((await comment(ana, id)).autor).toEqual({ id: ana.id, nome: 'Ana' })
  })

  it('o comentário sem nome não some para quem a pessoa bloqueou, senão diria de quem é', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const [hidden, fromBia] = [await publish(ana, 'Em segredo', true), await publish(bia)]
    await comment(ana, hidden.id, 'Obrigada a todos')
    await ana.call('PUT', '/bloqueios', { alvo: 'intencao', id: fromBia.id })
    expect(await commentsFor(bia, hidden.id)).toEqual(['Obrigada a todos'])
  })

  it('denunciar o comentário de quem pediu esconde só o comentário', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const [hidden, alsoHidden] = [await publish(ana, 'Em segredo', true), await publish(ana, 'Outro segredo', true)]
    const thanks = await comment(ana, hidden.id, 'Obrigada a todos')
    const answer = await bia.call('POST', '/denuncias', { alvo: 'comentario', id: thanks.id, razao: 'outro' })
    expect([answer.status, answer.body]).toEqual([204, null])
    expect(await commentsFor(bia, hidden.id)).toEqual([])
    expect((await wallOf(bia)).toSorted()).toEqual([hidden.id, alsoHidden.id].toSorted())
  })

  it('denunciar também não: some só o que foi denunciado', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const [hidden, alsoHidden] = [await publish(ana, 'Em segredo', true), await publish(ana, 'Outro segredo', true)]
    await bia.call('POST', '/denuncias', { alvo: 'intencao', id: hidden.id, razao: 'outro' })
    expect(await wallOf(bia)).toEqual([alsoHidden.id])
  })
})

describe('bloqueio', () => {
  it('esconde dos dois lados o que é assinado, e desfazer traz de volta', async () => {
    const [ana, bia, caio] = [await join('Ana'), await join('Bia'), await join('Caio')]
    const [fromAna, fromBia, fromCaio] = [await publish(ana), await publish(bia), await publish(caio)]
    const spoken = await comment(bia, fromCaio.id, 'Da Bia')
    await comment(ana, fromCaio.id, 'Da Ana')
    await ana.call('PUT', '/bloqueios', { alvo: 'comentario', id: spoken.id })
    await ana.call('PUT', '/bloqueios', { alvo: 'intencao', id: fromBia.id })

    expect((await wallOf(ana)).toSorted()).toEqual([fromAna.id, fromCaio.id].toSorted())
    expect((await wallOf(bia)).toSorted()).toEqual([fromBia.id, fromCaio.id].toSorted())
    expect(await commentsFor(ana, fromCaio.id)).toEqual(['Da Ana'])
    expect(await commentsFor(bia, fromCaio.id)).toEqual(['Da Bia'])
    expect((await commentsFor(caio, fromCaio.id)).toSorted()).toEqual(['Da Ana', 'Da Bia'])
    expect((await bia.call('POST', `/intencoes/${fromAna.id}/comentarios`, { texto: 'Insisto' })).status).toBe(404)
    expect((await bia.call('PUT', `/intencoes/${fromAna.id}/reacoes/rezei`)).status).toBe(404)

    const blocks = await blocksOf(ana)
    expect(blocks.map(({ nome }) => nome)).toEqual(['Bia'])
    expect((await bia.call('DELETE', `/bloqueios/${blocks[0]!.id}`)).status).toBe(404)
    expect((await ana.call('DELETE', `/bloqueios/${blocks[0]!.id}`)).status).toBe(204)
    expect(await wallOf(ana)).toHaveLength(3)
  })

  it('não vale para si nem para o que não existe', async () => {
    const ana = await join('Ana')
    const { id } = await publish(ana)
    expect((await ana.call('PUT', '/bloqueios', { alvo: 'intencao', id })).body).toEqual(refused('sem-permissao'))
    expect((await ana.call('PUT', '/bloqueios', { alvo: 'intencao', id: crypto.randomUUID() })).body).toEqual(refused('nao-encontrado'))
    expect((await ana.call('PUT', '/bloqueios', { alvo: 'pessoa', id })).body).toEqual(refused('texto-invalido'))
  })
})

describe('denúncia', () => {
  it('diz a quem modera quando o pedido, ou o comentário de quem pediu, aparece sem nome no mural', async () => {
    const [ana, bia, clara] = [await join('Ana'), await join('Bia'), await joinModerator()]
    const { id } = await publish(ana, 'Rezem por mim', true)
    const [own, other] = [await comment(ana, id, 'Deus lhes pague.'), await comment(bia, id, 'Rezei por você.')]
    for (const target of [{ alvo: 'intencao', id }, { alvo: 'comentario', id: own.id }, { alvo: 'comentario', id: other.id }]) {
      await clara.call('POST', '/denuncias', { ...target, razao: 'outro' })
    }
    const { body } = await clara.call<Reported[]>('GET', '/moderacao')
    expect(Object.fromEntries(body.map((item) => [item.id, item.semNome]))).toEqual({ [id]: true, [own.id]: true, [other.id]: false })
  })

  it('esconde só de quem denunciou, e repetir não dá erro nem conta de novo', async () => {
    const [ana, bia, clara] = [await join('Ana'), await join('Bia'), await joinModerator()]
    const { id } = await publish(ana)
    const spoken = await comment(ana, id, 'Comentário ruim')
    for (const input of [{ alvo: 'comentario', id: spoken.id }, { alvo: 'intencao', id }, { alvo: 'intencao', id }]) {
      expect((await bia.call('POST', '/denuncias', { ...input, razao: 'golpe', motivo: 'Mandou https://golpe.com' })).status).toBe(204)
    }
    expect(await wallOf(bia)).toEqual([])
    expect((await bia.call('GET', `/intencoes/${id}`)).status).toBe(404)
    expect(await wallOf(clara)).toEqual([id])
    const { body } = await clara.call<Reported[]>('GET', '/moderacao')
    expect(body.map(({ denuncias, motivos }) => [denuncias, motivos])).toEqual([[1, ['Mandou https://golpe.com']], [1, ['Mandou https://golpe.com']]])
    expect(body.every(({ semNome }) => !semNome)).toBe(true)
  })

  it('esconde o comentário denunciado sem esconder a intenção', async () => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const { id } = await publish(ana)
    const spoken = await comment(ana, id, 'Comentário ruim')
    await bia.call('POST', '/denuncias', { alvo: 'comentario', id: spoken.id, razao: 'ofensa' })
    expect(await commentsFor(bia, id)).toEqual([])
    expect(await commentsFor(ana, id)).toEqual(['Comentário ruim'])
  })

  it.each([{ razao: 'constructor' }, { razao: undefined }, { razao: 'golpe', motivo: 'a'.repeat(301) }, { razao: 'golpe', motivo: 7 }])('recusa %j', async (change) => {
    const [ana, bia] = [await join('Ana'), await join('Bia')]
    const { id } = await publish(ana)
    expect((await bia.call('POST', '/denuncias', { alvo: 'intencao', id, ...change })).status).toBe(400)
  })
})

describe('moderação', () => {
  it('é só para quem está na lista', async () => {
    const ana = await join('Ana')
    const { id } = await publish(ana)
    for (const answer of [await ana.call('GET', '/moderacao'), await ana.call('POST', '/moderacao', { alvo: 'intencao', id, decisao: 'apagar' })]) {
      expect([answer.status, answer.body]).toEqual([403, refused('sem-permissao')])
    }
  })

  it('mostra do mais denunciado ao menos; manter arquiva até uma denúncia nova', async () => {
    const [ana, bia, caio, clara] = [await join('Ana'), await join('Bia'), await join('Caio'), await joinModerator()]
    const [once, twice] = [await publish(ana, 'Denunciada uma vez'), await publish(ana, 'Denunciada duas', true)]
    const denounce = (who: Member, id: string, razao: string, motivo?: string) => who.call('POST', '/denuncias', { alvo: 'intencao', id, razao, motivo })
    await denounce(bia, twice.id, 'golpe', 'Pede "dinheiro", por fora')
    await denounce(caio, twice.id, 'perigo', 'Parece\nem risco')
    await denounce(bia, once.id, 'ofensa')
    const list = async () => (await clara.call<Reported[]>('GET', '/moderacao')).body
    const [first, second] = await list()
    expect(first).toMatchObject({ alvo: 'intencao', id: twice.id, texto: 'Denunciada duas', autorId: ana.id, autorNome: 'Ana', denuncias: 2 })
    expect(first!.razoes.toSorted()).toEqual(['golpe', 'perigo'])
    expect(first!.motivos.toSorted()).toEqual(['Parece\nem risco', 'Pede "dinheiro", por fora'])
    expect(JSON.stringify(first)).not.toMatch(new RegExp(`${bia.id}|${caio.id}|Bia|Caio`))
    expect(second).toMatchObject({ id: once.id, denuncias: 1, motivos: [] })

    await clara.call('POST', '/moderacao', { alvo: 'intencao', id: once.id, decisao: 'manter' })
    await denounce(bia, once.id, 'ofensa')
    expect((await list()).map(({ id }) => id)).toEqual([twice.id])
    expect(await wallOf(bia)).toEqual([])
    await denounce(caio, once.id, 'ofensa')
    expect(await list()).toHaveLength(2)

    expect((await clara.call('POST', '/moderacao', { alvo: 'intencao', id: twice.id, decisao: 'apagar' })).status).toBe(204)
    expect(await wallOf(ana)).toEqual([once.id])
    expect((await clara.call('POST', '/moderacao', { alvo: 'intencao', id: once.id, decisao: 'banir' })).status).toBe(400)
  })

  it('não vale para quem modera depois de suspenso', async () => {
    const [ana, clara, rita] = [await join('Ana'), await joinModerator(), await join('Rita', 'uid-de-outra-que-modera')]
    const [fromAna, fromRita] = [await publish(ana), await publish(rita)]
    await clara.call('POST', '/moderacao', { alvo: 'intencao', id: fromRita.id, decisao: 'suspender' })
    expect((await rita.call('DELETE', `/intencoes/${fromAna.id}`)).body).toEqual(refused('sem-permissao'))
    expect((await rita.call('GET', '/moderacao')).body).toEqual(refused('sem-permissao'))
  })

  it('suspender tira do ar o alvo e o que é assinado, e impede de escrever, mas não de ler, guardar a cópia e apagar a conta', async () => {
    const [ana, bia, clara] = [await join('Ana'), await join('Bia'), await joinModerator()]
    const [bad, other, fromBia] = [await publish(ana, 'Pedido ruim', true), await publish(ana), await publish(bia)]
    await comment(ana, fromBia.id)
    expect((await clara.call('POST', '/moderacao', { alvo: 'intencao', id: bad.id, decisao: 'suspender' })).status).toBe(204)

    expect(await wallOf(bia)).toEqual([fromBia.id])
    expect(other.id).not.toBe(bad.id)
    expect((await bia.call('GET', `/intencoes/${fromBia.id}`)).body).toMatchObject({ comentarios: 0 })
    const writes = [
      await ana.call('POST', '/intencoes', { texto: 'De novo', semNome: false }),
      await ana.call('POST', `/intencoes/${fromBia.id}/comentarios`, { texto: 'De novo' }),
      await ana.call('PUT', `/intencoes/${fromBia.id}/reacoes/coracao`),
      await ana.call('POST', '/denuncias', { alvo: 'intencao', id: fromBia.id, razao: 'outro' }),
      await ana.call('PUT', '/eu', { nome: 'Outro nome' }),
    ]
    for (const { status, body } of writes) expect([status, body]).toEqual([403, refused('suspenso')])
    expect((await ana.call('GET', '/eu')).body).toMatchObject({ nome: 'Ana', suspenso: true })
    expect((await ana.call('GET', '/intencoes')).status).toBe(200)
    expect((await ana.call('PUT', '/copia', { base: 0, dados: '{}' })).status).toBe(200)
    expect((await ana.call('DELETE', '/eu')).status).toBe(204)
  })
})
