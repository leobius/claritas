import { Fragment } from 'react'

const AFTER_STOP = /(?<=\.)|(?<=;) /

export function PlaceText({ place }: { readonly place: string }) {
  return place.split(AFTER_STOP).map((piece, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      <span className="place-piece">{piece}</span>
      {piece.endsWith(';') && ' '}
    </Fragment>
  ))
}
