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
    { focus: '.holy-card', text: 'Este é o dia na liturgia: a celebração, a cor e a semana. Em "Mensagem do dia" você abre a tradição de hoje e pode compartilhá-la.' },
    { focus: '.tradition', text: 'Aqui vem a tradição do dia: os costumes antigos da Igreja. O que estiver em "Para viver hoje" é uma sugestão nossa para pôr em prática.' },
    { focus: '.widget-grid', text: 'Estes cartões acompanham o seu dia: o canto gregoriano, o seu santo de devoção, orações, novenas e a próxima festa. O canto continua tocando enquanto você usa o app.' },
    { focus: '.home > .button.secondary', text: 'Aqui você escolhe quais cartões aparecem e em que ordem.' },
    { focus: '.masthead', text: 'No alto ficam os Santos, à esquerda, e os Salvos e os Ajustes, à direita. É nos Ajustes que você troca o santo de devoção.' },
    { focus: '.tab-bar', text: 'E aqui embaixo: o Calendário, o Missário, as Orações e o Aprender, com a Missa explicada parte por parte. Vamos lá?' },
  ],
  calendario: [
    { focus: '.calendar-header', text: 'Nas setas você troca o mês. O botão "Hoje" volta para o mês atual.' },
    { focus: '.days-grid', text: 'Cada dia mostra a celebração, e a barrinha embaixo mostra a cor litúrgica. Toque num dia para abrir a mensagem dele.' },
  ],
  missario: [
    { focus: '.page .segmented', text: '"O dia" ajuda a preparar a Missa, "A Missa" mostra cada parte da celebração, "Tridentina" apresenta a Missa do Missal de 1962, e no "Caderno" você anota o que tocou o seu coração.' },
    { focus: '.day-picker', text: 'Escolha o dia da Missa que quer preparar, por exemplo o próximo domingo.' },
    { focus: '.missal-grid', text: 'Aqui estão o tempo litúrgico, a semana e o ano das leituras, e o sentido da semana para ler antes de ir à Igreja.' },
  ],
  oracoes: [
    { focus: '.feature-card', text: 'O terço, com os mistérios de cada dia da semana, e logo abaixo a oração guiada da manhã e da noite, passo a passo.' },
    { focus: '.filter-chips', text: 'Filtre as orações por tipo: as básicas, as de Nossa Senhora, as do dia a dia, os salmos e as novenas.' },
    { focus: '.prayer-group', text: 'Toque numa oração para abri-la. Ela vem em português com o latim ao lado, e com o porquê, o como e o quando rezar.' },
  ],
  aprender: [
    { focus: '.topic-picker', text: 'Escolha um tema: a Missa, o ano litúrgico e as cores, o terço, a confissão, os sacramentos, a novena, o canto gregoriano e os gestos. Deslize para ver todos.' },
    { focus: '.animation-stage', text: 'As animações mostram como se faz. Elas rodam sozinhas, e você pode pausar quando quiser.' },
    { focus: '.mass-guide-nav', text: 'Com estes botões você vai de uma parte da Missa para a outra, no seu ritmo.' },
  ],
}
