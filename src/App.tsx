import { Activity, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { runTopBackHandler } from './app/backHandlers'
import { AppContext, type AppApi } from './app/context'
import { useClockValue } from './app/useClockValue'
import { Calendar } from './components/calendar/Calendar'
import { SettingsScreen } from './components/customize/SettingsScreen'
import { DevotionScreen } from './components/customize/DevotionScreen'
import { DayCardDialog } from './components/DayCardDialog'
import { HomeScreen } from './components/home/HomeScreen'
import { GospelScreen } from './components/gospel/GospelScreen'
import { JesusScreen } from './components/gospel/JesusScreen'
import { HelpScreen } from './components/help/HelpScreen'
import { InvitesScreen } from './components/help/InvitesScreen'
import { ParentsScreen } from './components/help/ParentsScreen'
import { ImagesScreen } from './components/iconography/ImagesScreen'
import { IntentionsScreen } from './components/intentions/IntentionsScreen'
import { ParishScreen } from './components/parish/ParishScreen'
import { RoutineScreen } from './components/routine/RoutineScreen'
import { LearnScreen } from './components/learn/LearnScreen'
import { TopicScreen } from './components/learn/TopicScreen'
import { PathScreen } from './components/paths/PathScreen'
import { QuestionScreen } from './components/questions/QuestionScreen'
import { QuestionsScreen } from './components/questions/QuestionsScreen'
import { MissalScreen } from './components/missal/MissalScreen'
import { Opening, type Arrival } from './components/opening/Opening'
import { PrayerDetail } from './components/prayers/PrayerDetail'
import { PrayersScreen } from './components/prayers/PrayersScreen'
import { GuidedPrayerScreen } from './components/prayers/GuidedPrayerScreen'
import { RosaryScreen } from './components/rosary/RosaryScreen'
import { RosaryPrayer } from './components/rosary/RosaryPrayer'
import { DecadePrayer } from './components/rosary/DecadePrayer'
import { LivingRosaryScreen } from './components/rosary/LivingRosaryScreen'
import { AskPrayerScreen } from './components/together/AskPrayerScreen'
import { InviteScreen } from './components/together/InviteScreen'
import { RosaryTogetherScreen } from './components/together/RosaryTogetherScreen'
import { TogetherScreen } from './components/together/TogetherScreen'
import { EncounterScreen } from './components/encounter/EncounterScreen'
import { DoorScreen } from './components/saints/DoorScreen'
import { DoorsScreen } from './components/saints/DoorsScreen'
import { SaintPage } from './components/saints/SaintPage'
import { SaintsList } from './components/saints/SaintsList'
import { SaintsScreen } from './components/saints/SaintsScreen'
import { SavedScreen } from './components/saved/SavedScreen'
import { SpecialPopup } from './components/specials/SpecialPopup'
import { SpecialScreen } from './components/specials/SpecialScreen'
import { SideMenu } from './components/menu/SideMenu'
import { TabBar } from './components/ui/TabBar'
import { ChantScreen } from './components/chants/ChantScreen'
import { AmbienceProvider } from './ambience/AmbienceProvider'
import { MiniPlayer } from './components/chants/MiniPlayer'
import { Tour } from './components/ui/Tour'
import { TOURS, TOUR_LABEL } from './home/tours'
import { ChantPlayerProvider } from './chants/player'
import { liturgicalDay } from './liturgy/calendar'
import { fromIsoKey, isoKey, sundayOnOrAfter, todayKey as computeTodayKey } from './liturgy/dates'
import type { LiturgicalDay } from './liturgy/types'
import { currentPage, goBack, INITIAL_NAV, openPage, replacePage, selectTab, type NavState, type Page } from './navigation/routes'
import { saintById } from './saints'
import { activeSpecial, currentNotice } from './specials'
import { finishOpening, loadPreferences, markNoticeSeen, markTourSeen, resetTours, savePreferences, setOnboardingSeen } from './storage/preferences'
import { loadAppointments, persistAppointments } from './storage/appointments'
import { loadLivingRosary, persistLivingRosary } from './storage/livingRosary'
import { useInviteLinks } from './together/useInviteLinks'
import { loadMet, meetSaint, persistMet } from './storage/encounters'
import { loadIntentions, persistIntentions } from './storage/intentions'
import { chooseMotive, loadJourney, persistJourney } from './storage/journey'
import { loadParish, persistParish } from './storage/parish'
import { loadRoutine, persistRoutine } from './storage/routine'
import { useReminders } from './notifications/useReminders'
import { loadNovenas, persistNovenas, startNovena, stopNovena } from './storage/novenas'
import { loadSaved, persistSaved, toggleSaved } from './storage/saved'
import { usePersisted } from './storage/usePersisted'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { useBackButton } from './useBackButton'

const readTodayKey = () => computeTodayKey()

function pageKey(page: Page, depth: number): string {
  return `${depth}:${page.kind}:${'id' in page ? page.id : ''}`
}

function PageView({ page }: { readonly page: Page }) {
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
  if (page.kind === 'evangelhos') return <GospelScreen />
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
  if (page.kind === 'rezar-dezena') return <DecadePrayer />
  if (page.kind === 'ajuda') return <HelpScreen />
  if (page.kind === 'pais') return <ParentsScreen />
  if (page.kind === 'salvos') return <SavedScreen />
  if (page.kind === 'ajustes') return <SettingsScreen />
  if (page.kind === 'devocao') return <DevotionScreen />
  if (page.kind === 'terco') return <RosaryScreen />
  if (page.kind === 'rezar-terco') return <RosaryPrayer />
  if (page.kind === 'guiada') return <GuidedPrayerScreen key={page.id} id={page.id} />
  if (page.kind === 'especial') return <SpecialScreen key={page.id} id={page.id} parte={page.parte} />
  if (page.kind === 'oracao') return <PrayerDetail key={page.id} id={page.id} />
  const saint = saintById(page.id)
  return saint ? <SaintPage key={saint.id} saint={saint} /> : <SaintsList />
}

interface Place {
  readonly scroll: number
  readonly focus: Element | null
}

export default function App() {
  const todayKey = useClockValue(readTodayKey)
  const [nav, setNav] = useState<NavState>(INITIAL_NAV)
  const [selected, setSelected] = useState<LiturgicalDay | null>(null)
  const [prefs, updatePrefs] = usePersisted(loadPreferences, savePreferences)
  const [saved, updateSaved] = usePersisted(loadSaved, persistSaved)
  const [met, updateMet] = usePersisted(loadMet, persistMet)
  const [people, updatePeople] = usePersisted(loadIntentions, persistIntentions)
  const [parish, updateParish] = usePersisted(loadParish, persistParish)
  const [routine, updateRoutine] = usePersisted(loadRoutine, persistRoutine)
  const [novenas, updateNovenas] = usePersisted(loadNovenas, persistNovenas)
  const [livingRosary, updateLivingRosary] = usePersisted(loadLivingRosary, persistLivingRosary)
  const [appointments, updateAppointments] = usePersisted(loadAppointments, persistAppointments)
  const [journey, updateJourney] = usePersisted(loadJourney, persistJourney)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const page = currentPage(nav)
  const tourTab = !page && prefs.onboardingSeen && !selected && !prefs.toursSeen.includes(nav.tab) ? nav.tab : null
  const finishTour = useCallback(() => {
    if (tourTab) updatePrefs((p) => markTourSeen(p, tourTab))
  }, [tourTab, updatePrefs])

  const special = useMemo(() => activeSpecial(todayKey), [todayKey])
  const notice = special && currentNotice(special, todayKey)
  const onHome = !page && nav.tab === 'hoje' && prefs.onboardingSeen && !tourTab && !selected && !menuOpen
  const showNotice = onHome && notice !== undefined && !prefs.noticesSeen.includes(notice.key)

  useLayoutEffect(() => {
    document.documentElement.dataset.letra = prefs.textSize
  }, [prefs.textSize])

  const todayColor = useMemo(() => liturgicalDay(fromIsoKey(todayKey)).color, [todayKey])
  useLayoutEffect(() => {
    document.documentElement.dataset.cor = todayColor
  }, [todayColor])

  // A rolagem de cada nível (aba, página, página dentro de página) é guardada ao sair e devolvida ao voltar.
  const places = useRef<Place[]>([])
  const pending = useRef<Place | null>(null)
  const depth = nav.stack.length
  const shown = useRef(nav)
  useLayoutEffect(() => {
    shown.current = nav
  }, [nav])

  const open = useCallback((next: Page) => {
    setSelected(null)
    const target = openPage(shown.current, next)
    if (target === shown.current) return
    places.current[shown.current.stack.length] = { scroll: window.scrollY, focus: document.activeElement }
    setNav(target)
    window.scrollTo({ top: 0 })
  }, [])

  const openReminder = useCallback(
    (next: Page) => {
      setMenuOpen(false)
      open(next)
    },
    [open],
  )
  useReminders({ parish, routine, appointments, livingRosary, todayKey, onOpen: openReminder })
  useInviteLinks(openReminder)

  const replace = useCallback((next: Page) => {
    setNav((state) => replacePage(state, next))
    window.scrollTo({ top: 0 })
  }, [])

  const back = useCallback((): boolean => {
    const previous = goBack(shown.current)
    if (!previous) return false
    if (previous.stack.length < shown.current.stack.length) pending.current = places.current[previous.stack.length] ?? null
    setNav(previous)
    return true
  }, [])

  useLayoutEffect(() => {
    if (pending.current) window.scrollTo({ top: pending.current.scroll, behavior: 'instant' })
  }, [nav])

  useEffect(() => {
    if (pending.current?.focus instanceof HTMLElement) pending.current.focus.focus({ preventScroll: true })
    pending.current = null
  }, [nav])

  const api = useMemo<AppApi>(
    () => ({
      todayKey,
      open,
      replace,
      back,
      selectTab: (tab, view) => {
        setNav((state) => selectTab(state, tab, view))
        window.scrollTo({ top: 0 })
      },
      openMenu: () => setMenuOpen(true),
      openDay: setSelected,
      met,
      meet: (id) => updateMet((items) => meetSaint(items, id, todayKey)),
      people,
      updatePeople,
      parish,
      updateParish,
      routine,
      updateRoutine,
      saved,
      toggleSaved: (type, id) => updateSaved((items) => toggleSaved(items, type, id)),
      prefs,
      updatePrefs,
      showOnboarding: () => updatePrefs((p) => setOnboardingSeen(p, false)),
      replayTours: () => {
        updatePrefs(resetTours)
        setNav(INITIAL_NAV)
        window.scrollTo({ top: 0 })
      },
      novenas,
      startNovena: (id, startDate = todayKey) => updateNovenas((items) => startNovena(items, id, startDate)),
      stopNovena: (id) => updateNovenas((items) => stopNovena(items, id)),
      livingRosary,
      updateLivingRosary,
      journey,
      updateJourney,
      appointments,
      updateAppointments,
    }),
    [todayKey, open, replace, back, met, updateMet, people, updatePeople, parish, updateParish, routine, updateRoutine, saved, updateSaved, prefs, updatePrefs, novenas, updateNovenas, livingRosary, updateLivingRosary, journey, updateJourney, appointments, updateAppointments],
  )

  const enter = ({ page: next, motivo }: Arrival = {}) => {
    updatePrefs((p) => finishOpening(p, { tours: Object.keys(TOURS), notice: notice?.key }))
    if (motivo) updateJourney((current) => chooseMotive(current, motivo))
    const start = motivo === 'fundo' ? selectTab(INITIAL_NAV, 'missario', { data: isoKey(sundayOnOrAfter(fromIsoKey(todayKey))) }) : INITIAL_NAV
    const invited = page?.kind === 'convite' ? openPage(start, page) : start
    setNav(next ? openPage(invited, next) : invited)
    window.scrollTo({ top: 0 })
  }

  useBackButton(() => {
    if (!prefs.onboardingSeen) {
      if (!runTopBackHandler()) enter()
      return true
    }
    if (tourTab) {
      finishTour()
      return true
    }
    if (runTopBackHandler()) return true
    if (selected) {
      setSelected(null)
      return true
    }
    return back()
  })

  const leaveBrokenScreen = useCallback(() => {
    setNav(INITIAL_NAV)
    window.scrollTo({ top: 0 })
  }, [])

  const renderTab = () => {
    if (nav.tab === 'santos') return <SaintsScreen />
    if (nav.tab === 'missario') return <MissalScreen parte={nav.view?.parte} data={nav.view?.data} />
    if (nav.tab === 'oracoes') return <PrayersScreen parte={nav.view?.parte} />
    if (nav.tab === 'aprender') return <LearnScreen />
    return <HomeScreen />
  }

  return (
    <AppContext value={api}>
      <ChantPlayerProvider>
      <AmbienceProvider>
      <main className="app" inert={!prefs.onboardingSeen}>
        <Activity mode={page ? 'hidden' : 'visible'}>
          <ErrorBoundary key={`${nav.tab}:${nav.visit ?? 0}`} onLeave={nav.tab === INITIAL_NAV.tab ? undefined : leaveBrokenScreen}>{renderTab()}</ErrorBoundary>
        </Activity>
        {nav.stack.map((item, index) => (
          <Activity key={pageKey(item, index)} mode={index === depth - 1 ? 'visible' : 'hidden'}>
            <ErrorBoundary onLeave={leaveBrokenScreen}>
              <Suspense fallback={<div className="page-waiting" />}>
                <PageView page={item} />
              </Suspense>
            </ErrorBoundary>
          </Activity>
        ))}
      </main>
      <TabBar active={nav.tab} onChange={(tab) => api.selectTab(tab)} inert={!prefs.onboardingSeen} />
      <SideMenu open={menuOpen} onClose={closeMenu} />
      <DayCardDialog day={selected} onClose={() => setSelected(null)} onOpenSaint={(id) => open({ kind: 'santo', id })} />
      {!prefs.onboardingSeen && <Opening onFinish={enter} />}
      {special && notice && showNotice && (
        <SpecialPopup
          special={special.special}
          current={notice}
          onClose={() => updatePrefs((p) => markNoticeSeen(p, notice.key))}
          onOpen={() => {
            updatePrefs((p) => markNoticeSeen(p, notice.key))
            open({ kind: 'especial', id: special.special.id, parte: notice.notice.parte })
          }}
        />
      )}
      <MiniPlayer />
      {tourTab && <Tour key={tourTab} label={TOUR_LABEL[tourTab]} steps={TOURS[tourTab]} onDone={finishTour} />}
      </AmbienceProvider>
      </ChantPlayerProvider>
    </AppContext>
  )
}
