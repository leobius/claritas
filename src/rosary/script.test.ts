import { describe, expect, it } from 'vitest'
import { rosaryWalk } from '../content/learn/rosaryWalk'
import { decadeWalk, placeAt } from '../livingRosary/places'
import { prayerById, ROSARY_MYSTERIES } from '../prayers'
import { lineTime, phrases, rosaryScript, scriptMinutes, splitHolyName, type Line } from './script'

const SCRIPTS = ROSARY_MYSTERIES.map((set) => rosaryScript(rosaryWalk(set), set))
const textOf = ({ linhas }: (typeof SCRIPTS)[number], passo: number) => linhas.filter((line) => line.passo === passo).map(({ texto }) => texto)

describe('frases que cabem num fôlego', () => {
  it('quebra na pontuação, sem deixar pedaço solto', () => {
    expect(phrases('bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus.')).toEqual(['bendita sois vós entre as mulheres,', 'e bendito é o fruto do vosso ventre, Jesus.'])
    expect(phrases('Ave Maria, cheia de graça, o Senhor é convosco;')).toEqual(['Ave Maria, cheia de graça,', 'o Senhor é convosco;'])
    expect(phrases('Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.')).toEqual(['Santa Maria, Mãe de Deus,', 'rogai por nós, pecadores,', 'agora e na hora de nossa morte. Amém.'])
  })

  it('junta o pedaço curto ao lado em que ele cabe melhor', () => {
    expect(phrases('seu único Filho, Nosso Senhor, que foi concebido pelo poder do Espírito Santo;')).toEqual(['seu único Filho, Nosso Senhor,', 'que foi concebido pelo poder do Espírito Santo;'])
  })

  it('não muda nem perde uma palavra da oração', () => {
    ;['pai-nosso', 'ave-maria', 'gloria-ao-pai', 'credo-apostolos', 'oracao-de-fatima', 'salve-rainha'].forEach((id) =>
      prayerById(id)?.texto.forEach((line) => expect(phrases(line).join(' '), id).toBe(line)),
    )
  })

  it('nenhuma frase do terço fica comprida demais', () => {
    const longest = SCRIPTS.flatMap(({ linhas }) => linhas.map(({ texto }) => texto)).filter((text) => text.length > 64)
    expect(longest).toEqual([])
  })
})

describe('roteiro do terço', () => {
  it('segue todos os passos, na ordem, com linhas em cada um', () => {
    SCRIPTS.forEach((script, index) => {
      const walk = rosaryWalk(ROSARY_MYSTERIES[index])
      walk.forEach((step, passo) => expect(textOf(script, passo).length, step.titulo).toBeGreaterThan(0))
      const steps = script.linhas.map(({ passo }) => passo)
      expect(steps).toEqual(steps.toSorted((a, b) => a - b))
    })
  })

  it('divide cada oração entre quem puxa e quem responde, como no terço em comum', () => {
    const [script] = SCRIPTS
    const hail = script.linhas.filter(({ passo }) => passo === 9)
    expect(hail.map(({ parte }) => parte)).toEqual(['puxa', 'puxa', 'puxa', 'puxa', 'responde', 'responde', 'responde'])
    expect(hail.find(({ parte }) => parte === 'responde')?.texto).toBe('Santa Maria, Mãe de Deus,')
  })

  it('anuncia o mistério, medita e guarda um silêncio antes do Pai-Nosso', () => {
    const [script] = SCRIPTS
    const mystery = script.linhas.filter(({ passo }) => passo === 7)
    expect(mystery[0].texto).toBe('Primeiro mistério gozoso')
    expect(mystery[1].texto).toBe('A Anunciação do anjo a Nossa Senhora')
    expect(mystery.at(-1)?.tipo).toBe('silencio')
  })

  it('leva a intenção da dezena do Rosário Vivo depois do mistério', () => {
    const place = placeAt(1)
    if (!place) throw new Error('lugar 1')
    const { linhas } = rosaryScript(decadeWalk(place), place.terco, 'Reze também pela África.')
    expect(linhas.map(({ texto }) => texto)).toContain('Reze também pela África.')
  })

  it('o silêncio não encolhe com o ritmo, e o nome de Jesus ganha um respiro', () => {
    const { linhas } = SCRIPTS[0]
    const silence = linhas.find(({ tipo }) => tipo === 'silencio') as Line
    expect(lineTime(silence, 'ligeiro')).toBe(lineTime(silence, 'calmo'))
    const name = linhas.find(({ passo, texto }) => passo === 9 && texto.endsWith('Jesus.')) as Line
    expect(splitHolyName(name.texto)).toEqual(['e bendito é o fruto do vosso ventre, ', 'Jesus.'])
    expect(lineTime(name, 'normal')).toBeGreaterThan(lineTime({ ...name, texto: name.texto.replace('Jesus.', 'Maria.') }, 'normal'))
  })

  it('uma exclamação ou um chamado abre a frase seguinte, não fecha a anterior', () => {
    expect(phrases('Os meus pecados vos condenaram. Ah! pelo merecimento deste caminho, assisti a minha alma. Meu Jesus, quero viver unido a vós. Amém.')).toEqual([
      'Os meus pecados vos condenaram.',
      'Ah! pelo merecimento deste caminho,',
      'assisti a minha alma.',
      'Meu Jesus, quero viver unido a vós. Amém.',
    ])
  })

  it('o ritmo ligeiro apressa a oração repetida, nunca o anúncio e a meditação', () => {
    const { linhas } = SCRIPTS[0]
    const meditation = linhas.find(({ tipo }) => tipo === 'meditacao') as Line
    expect(lineTime(meditation, 'ligeiro')).toBe(lineTime(meditation, 'normal'))
    expect(lineTime(linhas[0], 'ligeiro')).toBeLessThan(lineTime(linhas[0], 'normal'))
  })

  it('nem no ritmo mais rápido uma Ave-Maria passa correndo', () => {
    const hail = SCRIPTS[0].linhas.filter(({ passo }) => passo === 9)
    expect(hail.reduce((total, line) => total + lineTime(line, 'ligeiro'), 0)).toBeGreaterThan(10_000)
  })

  it('no ritmo normal, um terço leva entre 14 e 22 minutos, e os ritmos mudam isso', () => {
    const minutes = (pace: 'calmo' | 'normal' | 'ligeiro') => scriptMinutes(SCRIPTS[0], pace)
    expect(minutes('normal')).toBeGreaterThan(14)
    expect(minutes('normal')).toBeLessThan(22)
    expect(minutes('calmo')).toBeGreaterThan(minutes('normal'))
    expect(minutes('ligeiro')).toBeLessThan(minutes('normal'))
  })
})
