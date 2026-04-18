/** Demo domain data — aligns with PRD concepts */

export type EventId = 'evt-morning' | 'evt-sunset'
export type ClubId = 'club-x' | 'club-east'

export const CLUBS: Record<
  ClubId,
  { id: ClubId; name: string; shortName: string; intro: string; members: number; est: string }
> = {
  'club-x': {
    id: 'club-x',
    name: 'Club X Running',
    shortName: 'Club X',
    intro: 'Weekend long runs & city loops.',
    members: 128,
    est: 'Est. 2019',
  },
  'club-east': {
    id: 'club-east',
    name: 'East Runners',
    shortName: 'East Runners',
    intro: 'Park loops & social 5Ks.',
    members: 86,
    est: 'Est. 2021',
  },
}

export const EVENTS: Record<
  EventId,
  {
    id: EventId
    title: string
    clubId: ClubId
    time: string
    place: string
    distanceLabel: string
    template: string
    joined: number
    groupOptions: string[]
  }
> = {
  'evt-morning': {
    id: 'evt-morning',
    title: 'Morning Riverside 10K',
    clubId: 'club-x',
    time: 'Sat 07:00',
    place: 'North gate',
    distanceLabel: '10 km',
    template: 'Weekend 10K',
    joined: 42,
    groupOptions: ['Group A — Easy pace', 'Group B — Tempo', 'Group C — Walk-run'],
  },
  'evt-sunset': {
    id: 'evt-sunset',
    title: 'Sunset Park Loop',
    clubId: 'club-east',
    time: 'Sat 07:00',
    place: 'East Park',
    distanceLabel: '5 km',
    template: 'Social 5K',
    joined: 28,
    groupOptions: ['Novice', 'Steady', 'Tempo'],
  },
}

export function eventById(id: string | null | undefined): (typeof EVENTS)[EventId] | undefined {
  if (!id || !(id in EVENTS)) return undefined
  return EVENTS[id as EventId]
}
