import type { GuidedPath, PathId } from './types'

const MODULES = import.meta.glob<{ readonly default: GuidedPath }>('./data/*.ts', { eager: true })

export const PATHS: readonly GuidedPath[] = Object.values(MODULES).map((module) => module.default)

export function pathById(id: PathId): GuidedPath | undefined {
  return PATHS.find((path) => path.id === id)
}
