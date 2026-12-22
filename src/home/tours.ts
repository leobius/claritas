import type { Tab } from '../navigation/routes'

export interface TourStep {
  readonly focus: string
  readonly text: string
}

export const TOUR_LABEL: Readonly<Record<Tab, string>> = {
  hoje: 'Conhecendo a tela Hoje',
  calendario: 'Conhecendo o calendário',
  missario: 'Conhecendo o Missário',
  oracoes: 'Conhecendo as orações',
  aprender: 'Conhecendo o Aprender',
}

export const TOURS: Readonly<Record<Tab, readonly TourStep[]>> = {
  hoje: [
    { focus: '.day-hero-text', text: 'O que a Igreja celebra hoje. Em "Mensagem do dia" você lê a história e a tradição, e pode compartilhar.' },
    { focus: '.week-strip', text: 'Toque num dia da semana e a tela muda para ele. O ponto dourado marca uma festa.' },
    { focus: '.home-tiles', text: 'O Evangelho da Missa e uma oração para este momento do dia.' },
    { focus: '.menu-button', text: 'O resto mora neste menu: santos, novenas, caderno da Missa, salvos e ajustes.' },
    { focus: '.tab-bar', text: 'E aqui embaixo: o Calendário, o Missário, as Orações e o Aprender, com a Missa explicada parte por parte. Vamos lá?' },
  ],
  calendario: [
    { focus: '.calendar-header', text: 'Nas setas, ou deslizando o dedo, você troca o mês. Em outro mês, aparece o botão "Hoje".' },
    { focus: '.days-grid', text: 'O pontinho mostra a cor litúrgica, e os dias pintados são festas. Toque num dia para ver o que a Igreja celebra.' },
  ],
  missario: [
    { focus: '.page .segmented', text: '"O dia" ajuda a preparar a Missa, "A Missa" mostra cada parte da celebração, "Tridentina" apresenta a Missa do Missal de 1962, e no "Caderno" você anota o que tocou o seu coração.' },
    { focus: '.week-strip', text: 'Toque no dia da Missa que quer preparar, por exemplo o próximo domingo. Deslize para mudar de semana.' },
    { focus: '.readings-card', text: 'Aqui estão as leituras que você vai ouvir. Logo abaixo, o sentido da semana, para ler antes de ir à Igreja.' },
  ],
  oracoes: [
    { focus: '.moment-card', text: 'Uma oração para este momento do dia. Ela muda com a hora: manhã, Angelus, noite.' },
    { focus: '.duo', text: 'O terço, com os mistérios de hoje, e a oração guiada da manhã e da noite, passo a passo.' },
    { focus: '.category-grid', text: 'Escolha um tipo de oração: as primeiras, as de Nossa Senhora, as do dia a dia, os salmos e as novenas. A busca procura em todas.' },
    { focus: '.prayer-group', text: 'Toque numa oração para abri-la. Ela vem em português com o latim ao lado, e com o porquê, o como e o quando rezar.' },
  ],
  aprender: [
    { focus: '.topic-picker', text: 'Escolha um tema: a Missa, o ano litúrgico e as cores, o terço, a confissão, os sacramentos, a novena, o canto e os gestos.' },
    { focus: '.animation-stage', text: 'As animações mostram como se faz. Elas rodam sozinhas, e você pode pausar quando quiser.' },
    { focus: '.mass-guide-nav', text: 'Com estes botões você vai de uma parte da Missa para a outra, no seu ritmo.' },
  ],
}
