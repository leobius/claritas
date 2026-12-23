import { PageHeader } from '../ui/PageHeader'
import { CurrentDevotion } from './CurrentDevotion'
import { DevotionPicker } from './DevotionPicker'

export function DevotionScreen() {
  return (
    <div className="page">
      <PageHeader showBack title="Santo de devoção" intro="Um amigo no Céu para pedir por você. Toque de novo no escolhido para tirar." />
      <CurrentDevotion />
      <DevotionPicker />
    </div>
  )
}
