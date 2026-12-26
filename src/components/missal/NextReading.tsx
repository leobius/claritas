import { bookName } from '../../missal/lectionary/citation'
import type { DayReading } from '../../missal/readings'
import { Icon } from '../ui/Icon'
import { PlaceText } from './PlaceText'

export function NextReading({ reading: { passages }, onRead }: { readonly reading: DayReading; readonly onRead: () => void }) {
  const [{ book, place }] = passages
  return (
    <button type="button" className="next-reading" onClick={onRead}>
      <span>
        <small>Próxima leitura</small>
        <strong>
          {bookName(book)} <PlaceText place={place} />
        </strong>
      </span>
      <Icon name="avancar" />
    </button>
  )
}
