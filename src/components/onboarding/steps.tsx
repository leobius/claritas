import { IMAGES } from '../../content/images'
import { NameField } from '../customize/NameField'
import { ArchImage } from '../ui/ArchImage'

export function IntroStep() {
  const art = IMAGES.advento
  return (
    <div className="onboarding-step">
      {art && <ArchImage art={art} className="onboarding-art" />}
      <h1 id="onboarding-title" className="onboarding-title">Bem-vindo à Claritas</h1>
      <p className="onboarding-text">
        Um companheiro para quem está chegando à Igreja. Aqui você aprende a tradição sem pressa: o dia litúrgico, as
        orações, a Missa parte por parte e a vida dos santos.
      </p>
      <p className="onboarding-text soft">O app explica, não cobra. Abra quando quiser.</p>
      <NameField />
    </div>
  )
}

export function CardStep() {
  const art = IMAGES['nossa-senhora-de-guadalupe']
  return (
    <div className="onboarding-step">
      <div className="onboarding-cards" aria-hidden="true">
        <span className="mini-card back" />
        <span className="mini-card">
          {art && <img src={art.arquivo} alt="" />}
          <span className="mini-lines" />
        </span>
      </div>
      <h1 id="onboarding-title" className="onboarding-title">Um dia de cada vez</h1>
      <p className="onboarding-text">
        Todo dia a Igreja celebra algo: um santo, uma festa, um tempo. A página Hoje mostra o que se celebra e uma coisa
        nova para aprender. No Calendário, cada dia abre uma mensagem com a tradição daquele dia.
      </p>
    </div>
  )
}
