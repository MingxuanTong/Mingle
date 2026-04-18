import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { CLUBS, EVENTS, type ClubId, type EventId } from '../data/appData'

export type MainTab = 'discover' | 'run' | 'community' | 'profile'

export type Modal =
  | null
  | 'switchClub'
  | 'editProfile'
  | 'eventJoin'
  | 'eventCheckIn'
  | 'stats'
  | 'publish'
  | 'dashboard'

export type CommunitySection = 'events' | 'album' | 'rank'
export type LeaderTier = 'novice' | 'intermediate' | 'elite'
export type LeaderMetric = 'distance' | 'pace'

export type Registration = {
  clubId: ClubId
  group: string
  checkedIn: boolean
}

export type RunRecord = {
  id: string
  eventId: EventId
  title: string
  clubId: ClubId
  distanceKm: string
  pace: string
  group: string
  dateLabel: string
}

type Auth = 'login' | 'register' | 'app'

type Ctx = {
  auth: Auth
  tab: MainTab
  runRecording: boolean
  modal: Modal
  modalEventId: EventId | null
  registrations: Partial<Record<EventId, Registration>>
  focusEventId: EventId | null
  activeClubId: ClubId
  communitySection: CommunitySection
  leaderTier: LeaderTier
  leaderMetric: LeaderMetric
  runRecords: RunRecord[]
  profileName: string
  profileBio: string
  toast: string | null

  setAuth: (a: Auth) => void
  setTab: (t: MainTab) => void
  setRunRecording: (v: boolean) => void
  openModal: (m: Exclude<Modal, null>, eventId?: EventId | null) => void
  closeModal: () => void

  registerForEvent: (eventId: EventId, group: string) => void
  completeCheckIn: (eventId: EventId) => void
  appendRunRecord: () => void
  switchClub: (clubId: ClubId) => void
  setCommunitySection: (s: CommunitySection) => void
  setLeaderTier: (t: LeaderTier) => void
  setLeaderMetric: (m: LeaderMetric) => void
  setProfile: (name: string, bio: string) => void
  dismissToast: () => void
}

const RunAppCtx = createContext<Ctx | null>(null)

const initialReg: Partial<Record<EventId, Registration>> = {
  'evt-morning': { clubId: 'club-x', group: 'Group B — Tempo', checkedIn: false },
}

export function RunAppProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<Auth>('login')
  const [tab, setTabState] = useState<MainTab>('discover')
  const [runRecording, setRunRecording] = useState(false)
  const [modal, setModal] = useState<Modal>(null)
  const [modalEventId, setModalEventId] = useState<EventId | null>(null)
  const [registrations, setRegistrations] =
    useState<Partial<Record<EventId, Registration>>>(initialReg)
  const [focusEventId, setFocusEventId] = useState<EventId | null>('evt-morning')
  const [activeClubId, setActiveClubId] = useState<ClubId>('club-x')
  const [communitySection, setCommunitySection] = useState<CommunitySection>('events')
  const [leaderTier, setLeaderTier] = useState<LeaderTier>('novice')
  const [leaderMetric, setLeaderMetric] = useState<LeaderMetric>('distance')
  const [runRecords, setRunRecords] = useState<RunRecord[]>([
    {
      id: 'r1',
      eventId: 'evt-morning',
      title: 'Morning Riverside 10K',
      clubId: 'club-x',
      distanceKm: '8',
      pace: "5'40\"",
      group: 'Group B — Tempo',
      dateLabel: 'Apr 12',
    },
    {
      id: 'r2',
      eventId: 'evt-sunset',
      title: 'Sunset Park Loop',
      clubId: 'club-east',
      distanceKm: '8',
      pace: "6'02\"",
      group: 'Steady',
      dateLabel: 'Apr 8',
    },
  ])
  const [profileName, setProfileName] = useState('Alex Runner')
  const [profileBio, setProfileBio] = useState('City loops & half marathons.')
  const [toast, setToast] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2400)
  }, [])

  const setTab = useCallback(
    (t: MainTab) => {
      setTabState(t)
      if (t !== 'run') setRunRecording(false)
    },
    [],
  )

  const openModal = useCallback((m: Exclude<Modal, null>, eventId?: EventId | null) => {
    setModal(m)
    setModalEventId(eventId ?? null)
  }, [])

  const closeModal = useCallback(() => {
    setModal(null)
    setModalEventId(null)
  }, [])

  const registerForEvent = useCallback(
    (eventId: EventId, group: string) => {
      const ev = EVENTS[eventId]
      setRegistrations((prev) => ({
        ...prev,
        [eventId]: { clubId: ev.clubId, group, checkedIn: false },
      }))
      setFocusEventId(eventId)
      showToast(`Registered · ${ev.title}`)
      closeModal()
    },
    [closeModal, showToast],
  )

  const completeCheckIn = useCallback(
    (eventId: EventId) => {
      setRegistrations((prev) => {
        const cur = prev[eventId]
        if (!cur) return prev
        return {
          ...prev,
          [eventId]: { ...cur, checkedIn: true },
        }
      })
      setFocusEventId(eventId)
      showToast('Check-in complete — you can start a run.')
      closeModal()
    },
    [closeModal, showToast],
  )

  const appendRunRecord = useCallback(() => {
    const fid = focusEventId
    if (!fid) return
    const ev = EVENTS[fid]
    const reg = registrations[fid]
    const id = `r-${Date.now()}`
    const rec: RunRecord = {
      id,
      eventId: fid,
      title: ev.title,
      clubId: ev.clubId,
      distanceKm: '3.2',
      pace: `5'22"`,
      group: reg?.group ?? '—',
      dateLabel: 'Today',
    }
    setRunRecords((prev) => [rec, ...prev])
    setRunRecording(false)
    setTab('community')
    setCommunitySection('rank')
    showToast('Run saved · check the leaderboard')
  }, [focusEventId, registrations, setTab, showToast])

  const switchClub = useCallback(
    (clubId: ClubId) => {
      if (clubId === activeClubId) {
        closeModal()
        return
      }
      setActiveClubId(clubId)
      showToast(`Switched to ${CLUBS[clubId].shortName}`)
      closeModal()
    },
    [activeClubId, closeModal, showToast],
  )

  const setProfile = useCallback((name: string, bio: string) => {
    setProfileName(name)
    setProfileBio(bio)
  }, [])

  const dismissToast = useCallback(() => setToast(null), [])

  const value = useMemo(
    () =>
      ({
        auth,
        tab,
        runRecording,
        modal,
        modalEventId,
        registrations,
        focusEventId,
        activeClubId,
        communitySection,
        leaderTier,
        leaderMetric,
        runRecords,
        profileName,
        profileBio,
        toast,
        setAuth,
        setTab,
        setRunRecording,
        openModal,
        closeModal,
        registerForEvent,
        completeCheckIn,
        appendRunRecord,
        switchClub,
        setCommunitySection,
        setLeaderTier,
        setLeaderMetric,
        setProfile,
        dismissToast,
      }) satisfies Ctx,
    [
      auth,
      tab,
      runRecording,
      modal,
      modalEventId,
      registrations,
      focusEventId,
      activeClubId,
      communitySection,
      leaderTier,
      leaderMetric,
      runRecords,
      profileName,
      profileBio,
      toast,
      setTab,
      openModal,
      closeModal,
      registerForEvent,
      completeCheckIn,
      appendRunRecord,
      switchClub,
      setProfile,
      dismissToast,
    ],
  )

  return <RunAppCtx.Provider value={value}>{children}</RunAppCtx.Provider>
}

export function useRunApp() {
  const v = useContext(RunAppCtx)
  if (!v) throw new Error('useRunApp must be used inside RunAppProvider')
  return v
}

export { CLUBS, EVENTS }
