import { Capacitor, registerPlugin } from '@capacitor/core'

interface HomeScreenPlugin {
  canPlaceDay(): Promise<{ readonly possible: boolean }>
  placeDay(): Promise<{ readonly asked: boolean }>
}

const NAME = 'HomeScreen'
const homeScreen = registerPlugin<HomeScreenPlugin>(NAME)

export async function canPlaceDay(): Promise<boolean> {
  if (!Capacitor.isPluginAvailable(NAME)) return false
  try {
    return (await homeScreen.canPlaceDay()).possible
  } catch (error) {
    console.error('Não deu para saber se a tela inicial aceita o dia', error)
    return false
  }
}

export async function placeDay(): Promise<boolean> {
  try {
    return (await homeScreen.placeDay()).asked
  } catch (error) {
    console.error('A tela inicial não aceitou o dia', error)
    return false
  }
}
