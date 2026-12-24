export const ROSARY_LANGUAGES = ['portugues', 'latim'] as const

export type RosaryLanguage = (typeof ROSARY_LANGUAGES)[number]

export const LANGUAGE_LABEL: Readonly<Record<RosaryLanguage, string>> = { portugues: 'Português', latim: 'Latim' }
