import { useEffect, useState } from 'react'
import { loadGospel, type GospelText } from '../../missal/gospel'
import type { GospelBook } from '../../missal/gospel/passage'

type Loaded = { readonly book: GospelBook; readonly text?: GospelText; readonly hasFailed?: boolean }

export function useGospelText(book: GospelBook): Loaded {
  const [loaded, setLoaded] = useState<Loaded>({ book })
  useEffect(() => {
    let isCurrent = true
    loadGospel(book).then(
      (text) => isCurrent && setLoaded({ book, text }),
      () => isCurrent && setLoaded({ book, hasFailed: true }),
    )
    return () => {
      isCurrent = false
    }
  }, [book])
  return loaded.book === book ? loaded : { book }
}
