import { Activity, useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { runTopBackHandler } from './app/backHandlers'
import { AppContext, type AppApi } from './app/context'
import { useClockValue } from './app/useClockValue'
import { Calendar } from './components/calendar/Calendar'
import { SettingsScreen } from './components/customize/SettingsScreen'
import { DayCardDialog } from './components/DayCardDialog'
import { HomeScreen } from './components/home/HomeScreen'
import { LearnScreen } from './components/LearnScreen'
import { MissalScreen } from './components/missal/MissalScreen'
import { Onboarding } from './components/onboarding/Onboarding'
import { PrayerDetail } from './components/prayers/PrayerDetail'
import { PrayersScreen } from './components/prayers/PrayersScreen'
import { GuidedPrayerScreen } from './components/prayers/GuidedPrayerScreen'
import { RosaryScreen } from './components/prayers/RosaryScreen'
import { SaintPage } from './components/SaintPage'
import { SaintsList } from './components/SaintsList'
import { SavedScreen } from './components/saved/SavedScreen'
import { SpecialPopup } from './components/specials/SpecialPopup'
import { SpecialScreen } from './components/specials/SpecialScreen'
import { SideMenu } from './components/menu/SideMenu'
import { TabBar } from './components/ui/TabBar'
import { MiniPlayer } from './components/chants/MiniPlayer'
import { Tour } from './components/ui/Tour'
import { TOURS, TOUR_LABEL } from './home/tours'
import { ChantPlayerProvider } from './chants/player'
import { liturgicalDay } from './liturgy/calendar'
import { fromIsoKey, todayKey as computeTodayKey } from './liturgy/dates'
import type { MonthRef } from './liturgy/month'
import type { LiturgicalDay } from './liturgy/types'
import { currentPage, goBack, INITIAL_NAV, openPage, selectTab, type NavState, type Page } from './navigation/routes'
import { saintById } from './saints'
import { activeSpecial, currentNotice } from './specials'
import { loadPreferences, markNoticeSeen, markTourSeen, resetTours, savePreferences, setOnboardingSeen } from './storage/preferences'
import { loadNovenas, persistNovenas, startNovena, stopNovena } from './storage/novenas'
import { loadSaved, persistSaved, toggleSaved } from './storage/saved'
import { usePersisted } from './storage/usePersisted'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { useBackButton } from './useBackButton'

function monthOf(key: string): MonthRef {
  const date = fromIsoKey(key)
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 }
}

const readTodayKey = () => computeTodayKey()

function pageKey(page: Page, depth: number): string {
  return `${depth}:${page.kind}:${'id' in page ? page.id : ''}`
}

function PageView({ page }: { readonly page: Page }) {
  if (page.kind === 'santos') return <SaintsList />
  if (page.kind === 'salvos') return <SavedScreen />
  if (page.kind === 'ajustes') return <SettingsScreen />
  if (page.kind === 'terco') return <RosaryScreen />
  if (page.kind === 'guiada') return <GuidedPrayerScreen key={page.id} id={page.id} />
  if (page.kind === 'especial') return <SpecialScreen key={page.id} id={page.id} parte={page.parte} />
  if (page.kind === 'oracao') return <PrayerDetail key={page.id} id={page.id} />
  const saint = saintById(page.id)
  return saint ? <SaintPage key={saint.id} saint={saint} /> : <SaintsList />
}

export default function App() {
  const todayKey = useClockValue(readTodayKey)
  const [nav, setNav] = useState<NavState>(INITIAL_NAV)
  const [month, setMonth] = useState<MonthRef>(() => monthOf(todayKey))
  const [selected, setSelected] = useState<LiturgicalDay | null>(null)
  const [prefs, updatePrefs] = usePersisted(loadPreferences, savePreferences)
  const [saved, updateSaved] = usePersisted(loadSaved, persistSaved)
  const [novenas, updateNovenas] = usePersisted(loadNovenas, persistNovenas)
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
  const scrolls = useRef<number[]>([])
  const pendingScroll = useRef<number | null>(null)
  const depth = nav.stack.length

  const open = useCallback(
    (next: Page) => {
      scrolls.current[depth] = window.scrollY
      setSelected(null)
      setNav((state) => openPage(state, next))
      window.scrollTo({ top: 0 })
    },
    [depth],
  )

  const back = useCallback((): boolean => {
    const previous = goBack(nav)
    if (!previous) return false
    if (previous.stack.length < nav.stack.length) pendingScroll.current = scrolls.current[previous.stack.length] ?? 0
    setNav(previous)
    return true
  }, [nav])

  useLayoutEffect(() => {
    if (pendingScroll.current === null) return
    window.scrollTo({ top: pendingScroll.current, behavior: 'instant' })
    pendingScroll.current = null
  }, [nav])

  const api = useMemo<AppApi>(
    () => ({
      todayKey,
      open,
      back,
      selectTab: (tab, view) => {
        setNav((state) => selectTab(state, tab, view))
        window.scrollTo({ top: 0 })
      },
      openMenu: () => setMenuOpen(true),
      openDay: setSelected,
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
      startNovena: (id) => updateNovenas((items) => startNovena(items, id, todayKey)),
      stopNovena: (id) => updateNovenas((items) => stopNovena(items, id)),
    }),
    [todayKey, open, back, saved, updateSaved, prefs, updatePrefs, novenas, updateNovenas],
  )

  useBackButton(() => {
    if (!prefs.onboardingSeen) {
      updatePrefs((p) => setOnboardingSeen(p, true))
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
    if (nav.tab === 'calendario') {
      return <Calendar month={month} todayKey={todayKey} onChangeMonth={setMonth} onToday={() => setMonth(monthOf(todayKey))} onOpenDay={setSelected} />
    }
    if (nav.tab === 'missario') return <MissalScreen parte={nav.view?.parte} data={nav.view?.data} />
    if (nav.tab === 'oracoes') return <PrayersScreen parte={nav.view?.parte} />
    if (nav.tab === 'aprender') return <LearnScreen parte={nav.view?.parte} />
    return <HomeScreen />
  }

  return (
    <AppContext value={api}>
      <ChantPlayerProvider>
      <main className="app" inert={!prefs.onboardingSeen}>
        <Activity mode={page ? 'hidden' : 'visible'}>
          <ErrorBoundary key={`${nav.tab}:${nav.visit ?? 0}`} onLeave={nav.tab === INITIAL_NAV.tab ? undefined : leaveBrokenScreen}>{renderTab()}</ErrorBoundary>
        </Activity>
        {nav.stack.map((item, index) => (
          <Activity key={pageKey(item, index)} mode={index === depth - 1 ? 'visible' : 'hidden'}>
            <ErrorBoundary onLeave={leaveBrokenScreen}>
              <PageView page={item} />
            </ErrorBoundary>
          </Activity>
        ))}
      </main>
      <TabBar active={nav.tab} onChange={(tab) => api.selectTab(tab)} inert={!prefs.onboardingSeen} />
      <SideMenu open={menuOpen} onClose={closeMenu} />
      <DayCardDialog day={selected} onClose={() => setSelected(null)} onOpenSaint={(id) => open({ kind: 'santo', id })} />
      {!prefs.onboardingSeen && <Onboarding onFinish={() => updatePrefs((p) => setOnboardingSeen(p, true))} />}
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
      </ChantPlayerProvider>
    </AppContext>
  )
}
