import { useMemo } from 'react'
import { RunAppProvider, useRunApp } from './context/RunAppContext'
import { PhoneFrame } from './wireframes/PhoneChrome'
import { TabBar } from './wireframes/TabBar'
import {
  CommunityScreen,
  DashboardScreen,
  DiscoverScreen,
  EditProfileScreen,
  EventCheckInScreen,
  EventJoinScreen,
  LoginScreen,
  ProfileScreen,
  PublishScreen,
  RegisterScreen,
  RunIdleScreen,
  RunRecordingScreen,
  StatsScreen,
  SwitchClubScreen,
} from './wireframes/screens'

function RunAppShell() {
  const {
    auth,
    setAuth,
    tab,
    setTab,
    runRecording,
    modal,
    toast,
  } = useRunApp()

  const showMainChrome = auth === 'app' && modal === null
  const showTabBar = showMainChrome

  const mainBody = useMemo(() => {
    if (auth !== 'app') return null
    if (modal === 'switchClub') {
      return <SwitchClubScreen />
    }
    if (modal === 'editProfile') {
      return <EditProfileScreen />
    }
    if (modal === 'eventJoin') {
      return <EventJoinScreen />
    }
    if (modal === 'eventCheckIn') {
      return <EventCheckInScreen />
    }
    if (modal === 'stats') {
      return <StatsScreen />
    }
    if (modal === 'publish') {
      return <PublishScreen />
    }
    if (modal === 'dashboard') {
      return <DashboardScreen />
    }

    switch (tab) {
      case 'discover':
        return <DiscoverScreen />
      case 'run':
        return runRecording ? (
          <RunRecordingScreen />
        ) : (
          <RunIdleScreen />
        )
      case 'community':
        return <CommunityScreen />
      case 'profile':
        return <ProfileScreen />
      default:
        return null
    }
  }, [auth, modal, tab, runRecording])

  return (
    <PhoneFrame>
      {toast ? (
        <div
          role="status"
          className="pointer-events-none absolute bottom-[calc(4.5rem+env(safe-area-inset-bottom,0px))] left-1/2 z-50 max-w-[min(100%-2rem,20rem)] -translate-x-1/2 rounded-full bg-slate-900/90 px-4 py-2 text-center text-xs font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      ) : null}
      {auth === 'login' ? (
        <div className="flex min-h-0 min-w-0 flex-1 flex-col basis-0">
          <LoginScreen
            onLogin={() => setAuth('app')}
            onRegister={() => setAuth('register')}
            onPreview={() => setAuth('app')}
          />
        </div>
      ) : null}
      {auth === 'register' ? (
        <div className="flex min-h-0 min-w-0 flex-1 flex-col basis-0">
          <RegisterScreen
            onBack={() => setAuth('login')}
            onCreate={() => setAuth('app')}
            onLogin={() => setAuth('login')}
          />
        </div>
      ) : null}
      {auth === 'app' ? (
        <div className="flex min-h-0 min-w-0 flex-1 flex-col basis-0 overflow-hidden">
          {mainBody}
        </div>
      ) : null}
      {showTabBar ? (
        <TabBar
          active={tab}
          onChange={(t) => {
            setTab(t)
          }}
        />
      ) : null}
    </PhoneFrame>
  )
}

export default function App() {
  return (
    <RunAppProvider>
      <RunAppShell />
    </RunAppProvider>
  )
}
