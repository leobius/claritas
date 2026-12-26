import { placeAt, PLACES } from '../livingRosary/places'
import { AccountScreen } from './account/AccountScreen'
import { TermsScreen } from './account/TermsScreen'
import { BibleScreen } from './bible/BibleScreen'
import { BookScreen } from './bible/BookScreen'
import { ChapterScreen } from './bible/ChapterScreen'
import { Calendar } from './calendar/Calendar'
import { CatechismScreen } from './catechism/CatechismScreen'
import { SectionScreen } from './catechism/SectionScreen'
import { UnitScreen } from './catechism/UnitScreen'
import { ChantScreen } from './chants/ChantScreen'
import { CustomScreen } from './customs/CustomScreen'
import { CustomsScreen } from './customs/CustomsScreen'
import { DevotionScreen } from './customize/DevotionScreen'
import { SettingsScreen } from './customize/SettingsScreen'
import { EncounterScreen } from './encounter/EncounterScreen'
import { GlossaryScreen, GlossarySubjectScreen } from './glossary/GlossaryScreen'
import { WordScreen } from './glossary/WordScreen'
import { EncountersScreen } from './gospel/EncountersScreen'
import { JesusScreen } from './gospel/JesusScreen'
import { HelpScreen } from './help/HelpScreen'
import { InvitesScreen } from './help/InvitesScreen'
import { ParentsScreen } from './help/ParentsScreen'
import { ImagesScreen } from './iconography/ImagesScreen'
import { IntentionsScreen } from './intentions/IntentionsScreen'
import { TopicScreen } from './learn/TopicScreen'
import { LiturgyScreen } from './missal/LiturgyScreen'
import { ParishScreen } from './parish/ParishScreen'
import { PathScreen } from './paths/PathScreen'
import { NovenaPage } from './novenas/NovenaPage'
import { NovenaPrayer } from './novenas/NovenaPrayer'
import { GuidedPrayerScreen } from './prayers/GuidedPrayerScreen'
import { PrayerDetail } from './prayers/PrayerDetail'
import { QuestionScreen } from './questions/QuestionScreen'
import { QuestionsScreen } from './questions/QuestionsScreen'
import { DecadePrayer } from './rosary/DecadePrayer'
import { LivingRosaryScreen } from './rosary/LivingRosaryScreen'
import { MysteryPrayer } from './rosary/MysteryPrayer'
import { RosaryPrayer } from './rosary/RosaryPrayer'
import { RosaryScreen } from './rosary/RosaryScreen'
import { SearchScreen } from './search/SearchScreen'
import { WayPrayer } from './viaSacra/WayPrayer'
import { WayScreen } from './viaSacra/WayScreen'
import { RoutineScreen } from './routine/RoutineScreen'
import { DoorScreen } from './saints/DoorScreen'
import { DoorsScreen } from './saints/DoorsScreen'
import { SaintPage } from './saints/SaintPage'
import { SaintsList } from './saints/SaintsList'
import { SavedScreen } from './saved/SavedScreen'
import { SpecialScreen } from './specials/SpecialScreen'
import { AskPrayerScreen } from './together/AskPrayerScreen'
import { InviteScreen } from './together/InviteScreen'
import { RosaryTogetherScreen } from './together/RosaryTogetherScreen'
import { TogetherScreen } from './together/TogetherScreen'
import { MassReader } from './tridentine/MassReader'
import { TridentineTopic } from './tridentine/TridentineTopic'
import { ModerationScreen } from './wall/ModerationScreen'
import { WallIntentionScreen } from './wall/WallIntentionScreen'
import { WallScreen } from './wall/WallScreen'
import type { Page } from '../navigation/routes'
import { novenaById } from '../novenas'
import { saintById } from '../saints'

export function PageView({ page }: { readonly page: Page }) {
  if (page.kind === 'santos') return <SaintsList />
  if (page.kind === 'encontro') return <EncounterScreen key={page.id} id={page.id} />
  if (page.kind === 'portas') return <DoorsScreen start={page.id} />
  if (page.kind === 'porta') return <DoorScreen key={page.id} id={page.id} />
  if (page.kind === 'calendario') return <Calendar />
  if (page.kind === 'tema') return <TopicScreen key={page.id} id={page.id} />
  if (page.kind === 'caminho') return <PathScreen key={page.id} id={page.id} />
  if (page.kind === 'canto') return <ChantScreen key={page.id} slug={page.id} />
  if (page.kind === 'perguntas') return <QuestionsScreen />
  if (page.kind === 'pergunta') return <QuestionScreen key={page.id} id={page.id} />
  if (page.kind === 'evangelhos') return <EncountersScreen />
  if (page.kind === 'evangelho') return <LiturgyScreen key={page.data} dateKey={page.data} wanted={page.leitura} />
  if (page.kind === 'jesus') return <JesusScreen key={page.id} id={page.id} />
  if (page.kind === 'imagens') return <ImagesScreen />
  if (page.kind === 'pessoas') return <IntentionsScreen />
  if (page.kind === 'paroquia') return <ParishScreen />
  if (page.kind === 'rotina') return <RoutineScreen />
  if (page.kind === 'convites') return <InvitesScreen />
  if (page.kind === 'junto') return <TogetherScreen />
  if (page.kind === 'convite') return <InviteScreen key={page.id} link={page.id} />
  if (page.kind === 'terco-juntos') return <RosaryTogetherScreen />
  if (page.kind === 'pedir-oracao') return <AskPrayerScreen />
  if (page.kind === 'rosario-vivo') return <LivingRosaryScreen />
  if (page.kind === 'rezar-dezena') return <DecadePrayer eyesClosed={page.olhosFechados} />
  if (page.kind === 'costumes') return <CustomsScreen />
  if (page.kind === 'glossario') return <GlossaryScreen />
  if (page.kind === 'palavra') return <WordScreen key={page.id} id={page.id} />
  if (page.kind === 'biblia') return <BibleScreen text={page.texto} />
  if (page.kind === 'livro') return <BookScreen key={page.id} id={page.id} />
  if (page.kind === 'capitulo') return <ChapterScreen key={page.id} id={page.id} wanted={page.versiculo} />
  if (page.kind === 'catecismo') return <CatechismScreen text={page.texto} />
  if (page.kind === 'catecismo-tema') return <UnitScreen key={page.id} id={page.id} />
  if (page.kind === 'paragrafo') return <SectionScreen key={page.id} id={page.id} />
  if (page.kind === 'glossario-assunto') return <GlossarySubjectScreen key={page.id} id={page.id} />
  if (page.kind === 'conta') return <AccountScreen />
  if (page.kind === 'termos') return <TermsScreen />
  if (page.kind === 'mural') return <WallScreen />
  if (page.kind === 'pedido') return <WallIntentionScreen key={page.id} id={page.id} />
  if (page.kind === 'moderacao') return <ModerationScreen />
  if (page.kind === 'costume') return <CustomScreen key={page.id} id={page.id} />
  if (page.kind === 'ajuda') return <HelpScreen />
  if (page.kind === 'buscar') return <SearchScreen text={page.texto} />
  if (page.kind === 'pais') return <ParentsScreen />
  if (page.kind === 'salvos') return <SavedScreen />
  if (page.kind === 'ajustes') return <SettingsScreen />
  if (page.kind === 'devocao') return <DevotionScreen />
  if (page.kind === 'rezar-misterio') return <MysteryPrayer place={placeAt(page.lugar) ?? PLACES[0]} />
  if (page.kind === 'terco') return <RosaryScreen />
  if (page.kind === 'rezar-terco') return <RosaryPrayer eyesClosed={page.olhosFechados} chosen={page.conjunto} />
  if (page.kind === 'via-sacra') return <WayScreen />
  if (page.kind === 'rezar-via-sacra') return <WayPrayer isShort={page.curta ?? false} />
  if (page.kind === 'guiada') return <GuidedPrayerScreen key={page.id} id={page.id} />
  if (page.kind === 'especial') return <SpecialScreen key={page.id} id={page.id} parte={page.parte} />
  if (page.kind === 'tridentina') return <TridentineTopic key={page.id} id={page.id} />
  if (page.kind === 'acompanhar-missa') return <MassReader />
  if (page.kind === 'rezar-novena') {
    const praying = novenaById(page.id)
    return praying ? <NovenaPrayer key={page.id} novena={praying} /> : <PrayerDetail key={page.id} id={page.id} />
  }
  if (page.kind === 'oracao') {
    const novena = novenaById(page.id)
    return novena ? <NovenaPage key={page.id} novena={novena} /> : <PrayerDetail key={page.id} id={page.id} />
  }
  const saint = saintById(page.id)
  return saint ? <SaintPage key={saint.id} saint={saint} /> : <SaintsList />
}
