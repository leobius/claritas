import { useEffect, useState } from 'react'

interface Loaded<K, T> {
  readonly key: K
  readonly value?: T
  readonly hasFailed?: boolean
}

export function useLoaded<K extends string, T>(key: K, load: (key: K) => Promise<T>): Loaded<K, T> {
  const [loaded, setLoaded] = useState<Loaded<K, T>>({ key })
  useEffect(() => {
    let isCurrent = true
    load(key).then(
      (value) => isCurrent && setLoaded({ key, value }),
      () => isCurrent && setLoaded({ key, hasFailed: true }),
    )
    return () => {
      isCurrent = false
    }
  }, [key, load])
  return loaded.key === key ? loaded : { key }
}
