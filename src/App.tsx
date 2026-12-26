import { Activity, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { runTopBackHandler } from './app/backHandlers'
import { AppContext, type AppApi } from './app/context'
import { markTextSize } from './app/textZoom'
import { useAppData } from './app/useAppData'
import { useClockValue } from './app/useClockValue'
import { PageView } from './components/PageView'
import { DayCardDialog } from './components/DayCardDialog'
import { HomeScreen } from './components/home/HomeScreen'
import { LearnScreen } from './components/learn/LearnScreen'
import { MissalScreen } from './components/missal/MissalScreen'
import { Opening, type Arrival } from './components/opening/Opening'
import { PrayersScreen } from './components/prayers/PrayersScreen'
import { SaintsScreen } from './components/saints/SaintsScreen'
import { SpecialPopup } from './components/specials/SpecialPopup'
import { SideMenu } from './components/menu/SideMenu'
import { TabBar } from './components/ui/TabBar'
import { AmbienceProvider } from './ambience/AmbienceProvider'
import { MiniPlayer } from './components/chants/MiniPlayer'
import { StorageNotice } from './components/ui/StorageNotice'
import { Tour } from './components/ui/Tour'
import { TOUR_LABEL, tourKey, tourPlace, tourSteps } from './home/tours'
import { ChantPlayerProvider } from './chants/player'
import { liturgicalDay } from './liturgy/calendar'
import { fromIsoKey, isoKey, sundayOnOrAfter, todayKey as computeTodayKey } from './liturgy/dates'
import type { LiturgicalDay } from './liturgy/types'
import { currentPage, goBack, INITIAL_NAV, openPage, replacePage, selectTab, type NavState, type Page } from './navigation/routes'
import { activeSpecial, currentNotice } from './specials'
import { finishOpening, markNoticeSeen, markTourSeen, resetTours, setOnboardingSeen } from './storage/preferences'
import { useInviteLinks } from './together/useInviteLinks'
import { meetSaint } from './storage/encounters'
import { chooseMotive } from './storage/journey'
import { useReminders } from './notifications/useReminders'
import { markPrayed, startNovena, stopNovena } from './storage/novenas'
import { toggleSaved } from './storage/saved'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { useBackButton } from './useBackButton'

const readTodayKey = () => computeTodayKey()

function pageKey(page: Page, depth: number): string {
  return `${depth}:${page.kind}:${'id' in page ? page.id : ''}`
}

interface Place {
  readonly scroll: number
  readonly focus: Element | null
}

export default function App() {
  const todayKey = useClockValue(readTodayKey)
  const [nav, setNav] = useState<NavState>(INITIAL_NAV)
  const [selected, setSelected] = useState<LiturgicalDay | null>(null)
  const {
    prefs, updatePrefs, saved, updateSaved, met, updateMet, people, updatePeople, parish, updateParish, routine, updateRoutine,
    novenas, updateNovenas, livingRosary, updateLivingRosary, appointments, updateAppointments, journey, updateJourney,
    notes, updateNotes, notesFailed, memories, updateMemories, rosaryStop, updateRosaryStop, wayStop, updateWayStop, readingStops, updateReadingStops, bibleStop, updateBibleStop, catechismStop, updateCatechismStop, saveFailed,
  } = useAppData()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const page = currentPage(nav)
  const place = tourPlace({ tab: nav.tab, parte: nav.view?.parte, isMenuOpen: menuOpen, isCovered: Boolean(page || selected) })
  const tour = place && prefs.onboardingSeen && !prefs.toursSeen.includes(tourKey(place)) ? place : null
  const steps = useMemo(() => (tour ? tourSteps(tour, prefs.toursSeen) : []), [tour, prefs.toursSeen])
  const finishTour = useCallback(() => {
    if (!tour) return
    updatePrefs((p) => markTourSeen(p, tourKey(tour)))
    window.scrollTo({ top: 0 })
    document.querySelector('.side-menu-panel')?.scrollTo({ top: 0 })
  }, [tour, updatePrefs])

  const special = useMemo(() => activeSpecial(todayKey), [todayKey])
  const notice = special && currentNotice(special, todayKey)
  const onHome = !page && nav.tab === 'hoje' && prefs.onboardingSeen && !tour && !selected && !menuOpen
  const showNotice = onHome && notice !== undefined && !prefs.noticesSeen.includes(notice.key)

  useLayoutEffect(() => {
    markTextSize(prefs.textSize)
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
      markNovenaPrayed: (id, on = todayKey) => updateNovenas((items) => markPrayed(items, id, on)),
      stopNovena: (id) => updateNovenas((items) => stopNovena(items, id)),
      livingRosary,
      updateLivingRosary,
      journey,
      updateJourney,
      appointments,
      updateAppointments,
      notes,
      updateNotes,
      notesFailed,
      memories,
      updateMemories,
      rosaryStop,
      updateRosaryStop,
      wayStop,
      updateWayStop,
      readingStops,
      updateReadingStops,
      bibleStop,
      updateBibleStop,
      catechismStop,
      updateCatechismStop,
    }),
    [todayKey, open, replace, back, met, updateMet, people, updatePeople, parish, updateParish, routine, updateRoutine, saved, updateSaved, prefs, updatePrefs, novenas, updateNovenas, livingRosary, updateLivingRosary, journey, updateJourney, appointments, updateAppointments, notes, updateNotes, notesFailed, memories, updateMemories, rosaryStop, updateRosaryStop, wayStop, updateWayStop, readingStops, updateReadingStops, bibleStop, updateBibleStop, catechismStop, updateCatechismStop],
  )

  const enter = ({ page: next, motivo }: Arrival = {}) => {
    updatePrefs((p) => finishOpening(p, notice?.key))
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
    if (tour) {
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
      <StorageNotice saveFailed={saveFailed} />
      {tour && <Tour key={tour} label={TOUR_LABEL[tour]} steps={steps} onDone={finishTour} />}
      </AmbienceProvider>
      </ChantPlayerProvider>
    </AppContext>
  )
}
