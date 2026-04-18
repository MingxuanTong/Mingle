import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { useRunApp } from '../context/RunAppContext'
import { CLUBS, EVENTS, eventById, type ClubId, type EventId } from '../data/appData'
import {
  ArrowLeft,
  BarChart3,
  Calendar,
  Camera,
  ChevronRight,
  ClipboardList,
  FileUp,
  ImageIcon,
  MapPin,
  Medal,
  Pause,
  Route,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { TopBar } from './PhoneChrome'

function cx(...parts: (string | false | undefined | null)[]) {
  return parts.filter(Boolean).join(' ')
}

const card =
  'rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80 transition-shadow duration-200 hover:shadow-md'
const section = 'text-[11px] font-semibold uppercase tracking-wider text-slate-500'
const pageScroll = 'min-h-0 flex-1 overflow-y-auto px-4 pb-8 pt-4'

function Avatar({
  label,
  className,
  sm,
}: {
  label: string
  className?: string
  sm?: boolean
}) {
  return (
    <div
      className={cx(
        'flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 font-heading text-sm font-bold text-white shadow-inner',
        sm ? 'size-10 text-xs' : 'size-11 text-sm',
        className,
      )}
      aria-hidden
    >
      {label.slice(0, 1).toUpperCase()}
    </div>
  )
}

function BtnPrimary({
  children,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { className?: string }) {
  return (
    <button
      type="button"
      className={cx(
        'cursor-pointer rounded-xl bg-orange-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

function BtnOutline({
  children,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { className?: string }) {
  return (
    <button
      type="button"
      className={cx(
        'cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-center text-sm font-medium text-slate-800 shadow-sm transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

function BackBtn({ onClick, label = 'Back' }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer rounded-full p-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
      aria-label={label}
    >
      <ArrowLeft className="size-5" strokeWidth={2} />
    </button>
  )
}

export function LoginScreen(props: {
  onLogin: () => void
  onRegister: () => void
  onPreview: () => void
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col" data-screen="login">
      <div className="relative overflow-hidden px-5 pb-6 pt-8">
        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-orange-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 size-40 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-orange-500/10 px-3 py-1 text-[11px] font-semibold text-orange-700 ring-1 ring-orange-500/20">
          <Sparkles className="size-3.5" aria-hidden />
          Run clubs · Events · Community
        </div>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-slate-900">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-600">Sign in to sync registrations and runs.</p>
      </div>
      <div className="flex flex-1 flex-col gap-4 px-5 pb-8">
        <label className="block text-sm font-medium text-slate-700">
          Email
          <div className="mt-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-500 ring-slate-200/80">
            you@example.com
          </div>
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Password
          <div className="mt-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-500">
            ••••••••
          </div>
        </label>
        <p className="text-xs text-slate-400">Validation messages appear here in production.</p>
        <BtnPrimary className="w-full py-3.5" onClick={props.onLogin}>
          Log in
        </BtnPrimary>
        <button
          type="button"
          onClick={props.onRegister}
          className="cursor-pointer text-left text-sm font-medium text-orange-600 transition-colors hover:text-orange-700"
        >
          No account? Register
        </button>
        <button
          type="button"
          onClick={props.onPreview}
          className="cursor-pointer text-left text-sm text-slate-500 transition-colors hover:text-slate-700"
        >
          Preview app without signing in
        </button>
      </div>
    </div>
  )
}

export function RegisterScreen(props: {
  onBack: () => void
  onCreate: () => void
  onLogin: () => void
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col" data-screen="register">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-slate-200/90 bg-white/90 px-3 backdrop-blur-sm">
        <BackBtn onClick={props.onBack} />
        <div>
          <p className="font-heading text-lg font-semibold text-slate-900">Create account</p>
          <p className="text-xs text-slate-500">Email + password (demo)</p>
        </div>
      </header>
      <div className="flex flex-1 flex-col gap-4 px-5 py-5">
        <Field label="Email" value="you@example.com" />
        <Field label="Password" value="••••••••" />
        <Field label="Confirm password" value="••••••••" />
        <p className="text-xs text-slate-400">(validation message area)</p>
        <BtnPrimary className="w-full py-3.5" onClick={props.onCreate}>
          Create account
        </BtnPrimary>
        <button
          type="button"
          onClick={props.onLogin}
          className="cursor-pointer text-left text-sm text-slate-600 transition-colors hover:text-slate-900"
        >
          Already have an account? Log in
        </button>
      </div>
    </div>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <div className="mt-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
        {value}
      </div>
    </label>
  )
}

const discoverOrder: EventId[] = ['evt-morning', 'evt-sunset']

export function DiscoverScreen() {
  const { registrations, openModal } = useRunApp()
  const myIds = discoverOrder.filter((id) => registrations[id])
  const sunset = EVENTS['evt-sunset']
  const sunsetReg = registrations['evt-sunset']

  return (
    <>
      <TopBar title="Discover" subtitle="Home" />
      <div className={pageScroll}>
        <p className={section}>My registrations</p>
        {myIds.length === 0 ? (
          <div className={cx(card, 'mt-3 p-6 text-center')}>
            <p className="text-sm text-slate-600">No registrations yet — browse recommended below.</p>
            <BtnPrimary
              className="mt-4 w-full !py-2.5"
              onClick={() => openModal('eventJoin', 'evt-sunset')}
            >
              Browse Sunset Park Loop
            </BtnPrimary>
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            {myIds.map((eid) => {
              const ev = EVENTS[eid]
              const club = CLUBS[ev.clubId]
              const reg = registrations[eid]!
              return (
                <div key={eid} className={cx(card, 'overflow-hidden')}>
                  <div className="flex gap-3 p-4">
                    <Avatar label={club.shortName} />
                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-base font-semibold text-slate-900">{ev.title}</p>
                      <p className="mt-1 flex flex-wrap items-center gap-1 text-xs text-slate-600">
                        <span className="font-medium text-orange-600">{club.shortName}</span>
                        <span>·</span>
                        <span>{reg.group.split(' — ')[0]}</span>
                        <span>·</span>
                        <span className={reg.checkedIn ? 'text-emerald-600' : 'text-amber-700'}>
                          {reg.checkedIn ? 'Checked in' : 'Registered'}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 border-t border-slate-100 px-4 pb-4 pt-3">
                    <button
                      type="button"
                      onClick={() => openModal('eventCheckIn', eid)}
                      disabled={reg.checkedIn}
                      className={cx(
                        'flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-semibold text-white transition-colors',
                        reg.checkedIn
                          ? 'cursor-not-allowed bg-slate-300'
                          : 'bg-orange-500 hover:bg-orange-600',
                      )}
                    >
                      <MapPin className="size-4" aria-hidden />
                      {reg.checkedIn ? 'Checked in' : 'Map check-in'}
                    </button>
                    <BtnOutline className="!py-2.5" onClick={() => openModal('eventJoin', eid)}>
                      Details
                    </BtnOutline>
                  </div>
                </div>
              )
            })}
          </div>
        )}
        <p className={cx(section, 'mt-8')}>Recommended</p>
        <div className={cx(card, 'mt-3 overflow-hidden')}>
          <div className="flex gap-3 p-4">
            <Avatar label={CLUBS[sunset.clubId].shortName} className="from-slate-500 to-slate-700" />
            <div className="min-w-0 flex-1">
              <p className="font-heading text-base font-semibold text-slate-900">{sunset.title}</p>
              <p className="mt-1 text-xs text-slate-600">
                <span className="font-medium text-orange-600">{CLUBS[sunset.clubId].shortName}</span> ·{' '}
                {sunset.time}
                {sunsetReg ? (
                  <span className="ml-1 font-medium text-emerald-600">· You&apos;re in</span>
                ) : null}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-slate-100 px-4 pb-4 pt-3">
            <BtnOutline className="!py-2.5" onClick={() => openModal('eventJoin', 'evt-sunset')}>
              View
            </BtnOutline>
            <BtnPrimary className="!py-2.5" onClick={() => openModal('eventJoin', 'evt-sunset')}>
              Details
            </BtnPrimary>
          </div>
        </div>
      </div>
    </>
  )
}

export function RunIdleScreen() {
  const {
    registrations,
    focusEventId,
    setTab,
    setRunRecording,
    openModal,
  } = useRunApp()

  const ordered: EventId[] = ['evt-morning', 'evt-sunset']
  const runEventId =
    (focusEventId && registrations[focusEventId] ? focusEventId : null) ??
    ordered.find((id) => registrations[id]) ??
    null
  const ev = runEventId ? EVENTS[runEventId] : null
  const reg = runEventId ? registrations[runEventId] : undefined
  const club = ev ? CLUBS[ev.clubId] : null
  const canRun = Boolean(ev && reg?.checkedIn)

  if (!ev || !reg || !club) {
    return (
      <>
        <TopBar title="Run" subtitle="Map" />
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-6 pb-8 pt-4 text-center">
          <p className="text-sm text-slate-600">
            Register for a club event in Discover, then complete map check-in to unlock the route.
          </p>
          <BtnPrimary className="w-full max-w-xs py-3.5" onClick={() => setTab('discover')}>
            Go to Discover
          </BtnPrimary>
        </div>
      </>
    )
  }

  if (!canRun) {
    return (
      <>
        <TopBar title="Run" subtitle="Map" />
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-6 pb-8 pt-4 text-center">
          <p className="font-heading text-base font-semibold text-slate-900">{ev.title}</p>
          <p className="text-sm text-slate-600">
            You&apos;re registered — complete map check-in before starting a run.
          </p>
          <div className="flex w-full max-w-xs flex-col gap-2">
            <BtnPrimary className="py-3.5" onClick={() => openModal('eventCheckIn', runEventId)}>
              Open map check-in
            </BtnPrimary>
            <BtnOutline className="py-3.5" onClick={() => setTab('discover')}>
              Discover
            </BtnOutline>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <TopBar title="Run" subtitle="Map" />
      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950">
          <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden>
            <defs>
              <pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0H0V24" fill="none" stroke="rgb(148 163 184)" strokeOpacity="0.2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#g)" />
          </svg>
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <path
              d="M80 480 Q 120 360 180 300 T 320 120"
              fill="none"
              stroke="#fb923c"
              strokeWidth="4"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
          </svg>
          <div className="absolute left-[28%] top-[62%] flex size-10 items-center justify-center rounded-full bg-orange-500 shadow-lg ring-4 ring-orange-500/30">
            <MapPin className="size-5 text-white" aria-hidden />
          </div>
        </div>
        <p className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 font-heading text-2xl font-bold text-white/25">
          Route preview
        </p>
        <div className="absolute inset-x-0 top-3 px-3">
          <div className={cx(card, '!rounded-2xl border-0 p-3 shadow-lg ring-0')}>
            <div className="flex gap-3">
              <Avatar label={club.shortName} sm />
              <div className="min-w-0 text-sm">
                <p className="font-heading font-semibold text-slate-900">{club.shortName}</p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {ev.title} · {ev.time} · {reg.group.split(' — ')[0]} ·{' '}
                  <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 font-medium text-emerald-700 ring-1 ring-emerald-200">
                    Checked in
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-4 flex justify-center px-3">
          <div className={cx(card, 'w-full max-w-[400px] p-4 shadow-xl ring-slate-200')}>
            <div className="grid grid-cols-2 gap-2">
              <StatMini label="Time" value="—" />
              <StatMini label="Calories" value="—" />
              <StatMini label="Distance" value="—" />
              <StatMini label="Pace" value="—" />
            </div>
            <BtnPrimary className="mt-4 w-full py-3.5 text-base" onClick={() => setRunRecording(true)}>
              Start run
            </BtnPrimary>
          </div>
        </div>
      </div>
    </>
  )
}

function StatMini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2">
      <p className="text-[11px] font-medium text-slate-500">{label}</p>
      <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-slate-900">{value}</p>
    </div>
  )
}

export function RunRecordingScreen() {
  const { focusEventId, appendRunRecord } = useRunApp()
  const eid = focusEventId ?? 'evt-morning'
  const ev = EVENTS[eid]
  const club = CLUBS[ev.clubId]

  return (
    <>
      <TopBar title="Run" subtitle="Recording" />
      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950" />
        <div className="absolute inset-x-0 top-3 px-3">
          <div className={cx(card, '!rounded-2xl p-3 shadow-lg')}>
            <div className="flex gap-3">
              <Avatar label={club.shortName} sm />
              <div className="min-w-0 text-sm">
                <p className="font-heading font-semibold text-slate-900">{club.shortName}</p>
                <p className="text-xs text-slate-600">{ev.title} · Recording</p>
              </div>
            </div>
          </div>
        </div>
        <p className="pointer-events-none absolute left-1/2 top-[40%] -translate-x-1/2 font-heading text-xl font-semibold text-white/20">
          Live map
        </p>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-center px-3 pb-4">
          <div className={cx(card, 'w-full max-w-[400px] p-4 shadow-xl')}>
            <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900 ring-1 ring-amber-200/80">
              <Pause className="size-4 shrink-0" aria-hidden />
              Session active — demo GPS
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <StatMini label="Time" value="12:34" />
              <StatMini label="Calories" value="142" />
              <StatMini label="Distance" value="3.2 km" />
              <StatMini label="Pace" value={`5'22" /km`} />
            </div>
            <BtnPrimary className="mt-4 w-full py-3.5" onClick={() => appendRunRecord()}>
              End · Leaderboard
            </BtnPrimary>
          </div>
        </div>
      </div>
    </>
  )
}

export function CommunityScreen() {
  const {
    activeClubId,
    communitySection,
    setCommunitySection,
    leaderTier,
    setLeaderTier,
    leaderMetric,
    setLeaderMetric,
    openModal,
  } = useRunApp()
  const club = CLUBS[activeClubId]
  const demoEvent = EVENTS['evt-morning']

  const tierLabel =
    leaderTier === 'novice' ? 'Novice' : leaderTier === 'intermediate' ? 'Intermediate' : 'Elite'

  return (
    <>
      <TopBar
        title="Community"
        subtitle="Your club"
        right={
          <button
            type="button"
            onClick={() => openModal('switchClub')}
            className="flex cursor-pointer items-center gap-1 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700 ring-1 ring-orange-200 transition-colors hover:bg-orange-100"
            aria-label="Switch club"
          >
            Switch
            <ChevronRight className="size-3.5" aria-hidden />
          </button>
        }
      />
      <div className={pageScroll}>
        <div className={cx(card, 'flex gap-4 p-4')}>
          <Avatar label={club.shortName} className="size-14 rounded-2xl text-lg" />
          <div className="min-w-0 text-sm">
            <p className="font-heading text-lg font-bold text-slate-900">{club.name}</p>
            <p className="mt-1 leading-snug text-slate-600">{club.intro}</p>
            <p className="mt-2 text-xs text-slate-500">
              {club.members} members · {club.est}
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-slate-100/80 p-1 ring-1 ring-slate-200/80">
          {(
            [
              ['events', 'Events'],
              ['album', 'Album'],
              ['rank', 'Rank'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setCommunitySection(id)}
              className={cx(
                'cursor-pointer rounded-xl py-2 text-center text-xs font-semibold transition-colors',
                communitySection === id
                  ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80'
                  : 'text-slate-600 hover:bg-white/60 hover:text-slate-900',
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {communitySection === 'events' ? (
          <div className={cx(card, 'mt-5 overflow-hidden')}>
            <div className="flex gap-3 p-4">
              <Avatar label={demoEvent.title.slice(0, 1)} />
              <div className="min-w-0">
                <p className="font-heading font-semibold text-slate-900">{demoEvent.title}</p>
                <p className="mt-1 text-xs text-slate-600">
                  {club.shortName} · {demoEvent.time} · {demoEvent.place}
                </p>
              </div>
            </div>
            <div className="border-t border-slate-100 px-4 pb-4">
              <BtnOutline className="w-full !py-2.5" onClick={() => openModal('eventJoin', demoEvent.id)}>
                Details
              </BtnOutline>
            </div>
          </div>
        ) : null}

        {communitySection === 'album' ? (
          <>
            <p className={cx(section, 'mt-6')}>Album</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className="flex aspect-square cursor-pointer items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 ring-1 ring-slate-200/80 transition hover:opacity-90"
                >
                  <ImageIcon className="size-6 text-slate-400" aria-hidden />
                </button>
              ))}
            </div>
          </>
        ) : null}

        {communitySection === 'rank' ? (
          <>
            <p className={cx(section, 'mt-6')}>Leaderboard</p>
            <p className="mt-1 text-xs text-slate-500">
              Tier: <span className="font-medium text-slate-700">{tierLabel}</span> · Sort:{' '}
              <span className="font-medium text-slate-700">{leaderMetric}</span>
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(
                [
                  ['novice', 'Novice'],
                  ['intermediate', 'Intermediate'],
                  ['elite', 'Elite'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLeaderTier(id)}
                  className={cx(
                    'cursor-pointer rounded-xl border py-2 text-[11px] font-semibold transition-colors',
                    leaderTier === id
                      ? 'border-orange-300 bg-orange-50 text-orange-900'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-orange-200 hover:bg-orange-50/50',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLeaderMetric('distance')}
                className={cx(
                  'cursor-pointer rounded-xl border py-2 text-xs font-semibold transition-colors',
                  leaderMetric === 'distance'
                    ? 'border-orange-200 bg-orange-50 text-orange-800'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                )}
              >
                Distance
              </button>
              <button
                type="button"
                onClick={() => setLeaderMetric('pace')}
                className={cx(
                  'cursor-pointer rounded-xl border py-2 text-xs font-semibold transition-colors',
                  leaderMetric === 'pace'
                    ? 'border-orange-200 bg-orange-50 text-orange-800'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                )}
              >
                Pace
              </button>
            </div>
            <div className="mt-4 space-y-2">
              <LbRow rank="1" name="User A" val={leaderMetric === 'pace' ? `5'10" /km` : '10 km'} tone="gold" />
              <LbRow rank="2" name="User B" val={leaderMetric === 'pace' ? `5'22" /km` : '8 km'} tone="silver" />
              <LbRow rank="3" name="Me" val={leaderMetric === 'pace' ? `5'40" /km` : '6 km'} tone="bronze" />
            </div>
          </>
        ) : null}
      </div>
    </>
  )
}

function LbRow({
  rank,
  name,
  val,
  tone,
}: {
  rank: string
  name: string
  val: string
  tone: 'gold' | 'silver' | 'bronze'
}) {
  const ring =
    tone === 'gold'
      ? 'from-amber-300 to-amber-500'
      : tone === 'silver'
        ? 'from-slate-300 to-slate-400'
        : 'from-amber-700 to-amber-900'
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-3 py-2.5 shadow-sm ring-1 ring-slate-100">
      <div
        className={cx(
          'flex size-8 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow-inner',
          ring,
        )}
      >
        {rank}
      </div>
      <span className="min-w-0 flex-1 font-medium text-slate-900">{name}</span>
      <span className="font-mono text-sm tabular-nums text-slate-600">{val}</span>
      <Medal className="size-4 text-orange-400/80" aria-hidden />
    </div>
  )
}

export function SwitchClubScreen() {
  const { activeClubId, closeModal, switchClub } = useRunApp()
  const clubs = [CLUBS['club-x'], CLUBS['club-east']]

  return (
    <>
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-slate-200/90 bg-white/95 px-2 backdrop-blur-sm">
        <BackBtn onClick={closeModal} />
        <div>
          <p className="font-heading text-lg font-semibold text-slate-900">Switch club</p>
          <p className="text-xs text-slate-500">Pick your current community</p>
        </div>
      </header>
      <div className={cx(pageScroll, 'space-y-6')}>
        <p className={section}>Create community</p>
        <div className={cx(card, 'p-4')}>
          <p className="font-heading font-semibold text-slate-900">New running club</p>
          <p className="mt-2 text-sm text-slate-600">Start a group and invite members.</p>
          <BtnOutline className="mt-4 w-full !py-2.5" onClick={closeModal}>
            Create
          </BtnOutline>
        </div>
        <p className={section}>My communities</p>
        {clubs.map((c) => (
          <div key={c.id} className={cx(card, 'p-4')}>
            <p className="font-heading font-semibold text-slate-900">{c.name}</p>
            <p className="mt-2 text-sm text-slate-600">{c.intro}</p>
            <p className="mt-2 text-sm text-emerald-700">
              {activeClubId === c.id ? 'Current · joined' : 'Member'}
            </p>
            <BtnOutline
              className="mt-4 w-full !py-2.5"
              onClick={() => {
                switchClub(c.id)
              }}
            >
              {activeClubId === c.id ? 'Selected' : 'Switch here'}
            </BtnOutline>
          </div>
        ))}
        <p className={section}>Nearby</p>
        <ClubNear title="Nearby club A" clubId="club-x" />
        <ClubNear title="Nearby club B" clubId="club-east" />
      </div>
    </>
  )
}

function ClubNear({ title, clubId }: { title: string; clubId: ClubId }) {
  const { switchClub } = useRunApp()
  const c = CLUBS[clubId]
  return (
    <div className={cx(card, 'p-4')}>
      <p className="font-heading font-semibold text-slate-900">{title}</p>
      <p className="mt-2 text-sm text-slate-600">2.4 km · {c.members} members</p>
      <button
        type="button"
        onClick={() => switchClub(clubId)}
        className="mt-4 w-full cursor-pointer rounded-xl bg-slate-800 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-slate-900"
      >
        Switch
      </button>
    </div>
  )
}

export function ProfileScreen() {
  const { openModal, profileName, profileBio, runRecords, registrations } = useRunApp()
  const regCount = Object.keys(registrations).length

  return (
    <>
      <TopBar title="Profile" subtitle="Account" />
      <div className={pageScroll}>
        <div className={cx(card, 'flex items-start gap-4 p-4')}>
          <div className="size-16 shrink-0 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 ring-4 ring-orange-100" />
          <div className="min-w-0 flex-1">
            <p className="font-heading text-xl font-bold text-slate-900">{profileName}</p>
            <p className="mt-1 text-sm text-slate-600">{profileBio}</p>
          </div>
          <button
            type="button"
            onClick={() => openModal('editProfile')}
            className="cursor-pointer rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
          >
            Edit
          </button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className={cx(card, 'p-4')}>
            <p className="text-xs font-medium text-slate-500">Total distance</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900">128.4</p>
            <p className="text-xs text-slate-500">km</p>
          </div>
          <div className={cx(card, 'p-4')}>
            <p className="text-xs font-medium text-slate-500">Registrations</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900">{regCount}</p>
            <p className="text-xs text-slate-500">events</p>
          </div>
        </div>
        <p className={cx(section, 'mt-8')}>Leader tools</p>
        <div className="mt-3 space-y-2">
          <button
            type="button"
            onClick={() => openModal('publish')}
            className={cx(
              card,
              'flex w-full cursor-pointer items-center justify-center gap-2 py-3.5 text-sm font-semibold text-slate-900 hover:bg-slate-50',
            )}
          >
            <Calendar className="size-4 text-orange-500" aria-hidden />
            Publish event
          </button>
          <button
            type="button"
            onClick={() => openModal('dashboard')}
            className={cx(
              card,
              'flex w-full cursor-pointer items-center justify-center gap-2 py-3.5 text-sm font-semibold text-slate-900 hover:bg-slate-50',
            )}
          >
            <BarChart3 className="size-4 text-orange-500" aria-hidden />
            Dashboard
          </button>
        </div>
        <p className={cx(section, 'mt-8')}>Achievements</p>
        <div className={cx(card, 'flex items-start gap-3 p-4')}>
          <Trophy className="mt-0.5 size-5 text-amber-500" aria-hidden />
          <div>
            <p className="font-heading font-semibold text-slate-900">First 10K</p>
            <p className="mt-1 text-xs text-slate-600">Complete any 10 km club event.</p>
          </div>
        </div>
        <div className={cx(card, 'mt-3 flex items-start gap-3 p-4')}>
          <Medal className="mt-0.5 size-5 text-slate-400" aria-hidden />
          <div>
            <p className="font-heading font-semibold text-slate-900">Streak 4</p>
            <p className="mt-1 text-xs text-slate-600">Four weeks with a logged run.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => openModal('stats')}
          className={cx(
            card,
            'mt-6 flex w-full cursor-pointer items-center justify-center gap-2 py-3.5 text-sm font-semibold text-slate-900 hover:bg-slate-50',
          )}
        >
          <ClipboardList className="size-4 text-orange-500" aria-hidden />
          Stats report ({runRecords.length} runs)
        </button>
      </div>
    </>
  )
}

export function EditProfileScreen() {
  const { closeModal, profileName, profileBio, setProfile } = useRunApp()
  const [name, setName] = useState(profileName)
  const [bio, setBio] = useState(profileBio)

  useEffect(() => {
    setName(profileName)
    setBio(profileBio)
  }, [profileName, profileBio])

  return (
    <>
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-slate-200/90 bg-white/95 px-2 backdrop-blur-sm">
        <BackBtn onClick={closeModal} />
        <p className="font-heading text-lg font-semibold text-slate-900">Edit profile</p>
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 py-6">
        <label className="block text-sm font-medium text-slate-700">
          Display name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-center text-sm text-slate-800 outline-none ring-slate-200/80 focus:ring-2"
            autoComplete="name"
          />
        </label>
        <div>
          <p className="text-sm font-medium text-slate-700">Avatar</p>
          <button
            type="button"
            className="mt-2 flex h-14 w-full cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-sm text-slate-500 transition-colors hover:border-orange-300 hover:bg-orange-50/50"
          >
            <Camera className="mr-2 size-5" aria-hidden />
            Upload or change
          </button>
        </div>
        <label className="block text-sm font-medium text-slate-700">
          Bio (optional)
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-orange-200"
          />
        </label>
        <div className="mt-auto grid grid-cols-2 gap-3 pt-4">
          <BtnOutline onClick={closeModal}>Cancel</BtnOutline>
          <BtnPrimary
            onClick={() => {
              setProfile(name.trim() || profileName, bio)
              closeModal()
            }}
          >
            Save
          </BtnPrimary>
        </div>
      </div>
    </>
  )
}

export function EventJoinScreen() {
  const { modalEventId, registrations, registerForEvent, closeModal } = useRunApp()
  const ev = eventById(modalEventId ?? 'evt-morning') ?? EVENTS['evt-morning']
  const club = CLUBS[ev.clubId]
  const existing = registrations[ev.id]
  const [group, setGroup] = useState(() => existing?.group ?? ev.groupOptions[0]!)

  useEffect(() => {
    const e = eventById(modalEventId ?? 'evt-morning') ?? EVENTS['evt-morning']
    const ex = registrations[e.id]?.group
    setGroup(ex ?? e.groupOptions[0]!)
  }, [modalEventId, registrations])

  return (
    <>
      <TopBar title="Event" subtitle="Template" />
      <div className={pageScroll}>
        <div className={cx(card, 'flex gap-3 p-4')}>
          <Avatar label={club.shortName} />
          <div className="min-w-0 text-sm">
            <p className="font-heading font-semibold text-slate-900">{club.name}</p>
            <p className="mt-1 text-slate-600">{club.intro}</p>
          </div>
        </div>
        <div className="mt-4 flex h-36 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 ring-1 ring-slate-200/80">
          <ImageIcon className="size-10 text-slate-400" aria-hidden />
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-sm text-slate-600">
          <MapPin className="size-4 text-orange-500" aria-hidden />
          Meet at {ev.place.toLowerCase()} · 10 min briefing
        </p>
        <div className={cx(card, 'mt-4 p-4')}>
          <p className="font-heading text-lg font-bold text-slate-900">{ev.title}</p>
          <p className="mt-2 text-sm text-slate-600">
            {ev.time} · {ev.place} · {ev.distanceLabel} · {ev.joined} joined
          </p>
        </div>
        <p className="mt-6 font-heading text-sm font-semibold text-slate-900">Group (single choice)</p>
        {ev.groupOptions.map((opt) => (
          <RadioRow key={opt} label={opt} selected={group === opt} onSelect={() => setGroup(opt)} />
        ))}
        <div className="mt-8 grid grid-cols-2 gap-3">
          <BtnOutline onClick={closeModal}>Back</BtnOutline>
          <BtnPrimary onClick={() => registerForEvent(ev.id, group)}>Register</BtnPrimary>
        </div>
      </div>
    </>
  )
}

function RadioRow({
  label,
  selected,
  onSelect,
}: {
  label: string
  selected?: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="mt-3 flex w-full cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left ring-1 ring-slate-100 transition-colors hover:border-orange-200"
    >
      <span
        className={cx(
          'flex size-5 shrink-0 items-center justify-center rounded-full border-2',
          selected ? 'border-orange-500 bg-orange-500' : 'border-slate-300',
        )}
        aria-hidden
      >
        {selected ? <span className="size-2 rounded-full bg-white" /> : null}
      </span>
      <span className="text-sm font-medium text-slate-800">{label}</span>
    </button>
  )
}

export function EventCheckInScreen() {
  const { modalEventId, registrations, completeCheckIn, closeModal } = useRunApp()
  const ev = eventById(modalEventId ?? 'evt-morning') ?? EVENTS['evt-morning']
  const club = CLUBS[ev.clubId]
  const reg = registrations[ev.id]

  return (
    <>
      <TopBar title="Event" subtitle="Details" />
      <div className={pageScroll}>
        <div className={cx(card, 'flex gap-3 p-4')}>
          <Avatar label={club.shortName} />
          <div className="min-w-0 text-sm">
            <p className="font-heading font-semibold text-slate-900">{club.name}</p>
            <p className="mt-1 text-slate-600">{club.intro}</p>
          </div>
        </div>
        <div className="mt-4 flex h-36 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 ring-1 ring-slate-200/80">
          <ImageIcon className="size-10 text-slate-400" aria-hidden />
        </div>
        <p className="mt-4 text-sm text-slate-600">Meetup note · arrive 15 min early.</p>
        <div className={cx(card, 'mt-4 p-4')}>
          <p className="font-heading text-lg font-bold text-slate-900">{ev.title}</p>
          <p className="mt-2 text-sm text-slate-600">
            {ev.time} · {reg ? 'Registered' : 'Not registered'} · {reg?.group.split(' — ')[0] ?? '—'}
          </p>
        </div>
        <BtnOutline className="mt-6 w-full !py-3" onClick={closeModal}>
          Back
        </BtnOutline>
        <button
          type="button"
          disabled={!reg || reg.checkedIn}
          onClick={() => completeCheckIn(ev.id)}
          className={cx(
            'mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white shadow-sm transition-colors',
            !reg || reg.checkedIn
              ? 'cursor-not-allowed bg-slate-300'
              : 'bg-emerald-500 hover:bg-emerald-600',
          )}
        >
          <MapPin className="size-4" aria-hidden />
          {reg?.checkedIn ? 'Already checked in' : 'Map check-in'}
        </button>
      </div>
    </>
  )
}

export function StatsScreen() {
  const { closeModal, runRecords, openModal } = useRunApp()
  const totalKm = runRecords.reduce(
    (acc, r) => acc + (Number.parseFloat(r.distanceKm) || 0),
    0,
  )

  return (
    <>
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-slate-200/90 bg-white/95 px-2 backdrop-blur-sm">
        <BackBtn onClick={closeModal} />
        <div>
          <p className="font-heading text-lg font-semibold text-slate-900">Stats</p>
          <p className="text-xs text-slate-500">Activity log</p>
        </div>
      </header>
      <div className={pageScroll}>
        <div className="grid grid-cols-2 gap-3">
          <div className={cx(card, 'p-4')}>
            <p className="text-xs font-medium text-slate-500">Runs</p>
            <p className="mt-1 font-mono text-3xl font-bold text-slate-900">{runRecords.length}</p>
          </div>
          <div className={cx(card, 'p-4')}>
            <p className="text-xs font-medium text-slate-500">Distance</p>
            <p className="mt-1 font-mono text-3xl font-bold text-slate-900">
              {Number.isFinite(totalKm) ? totalKm.toFixed(1) : '—'}
            </p>
            <p className="text-xs text-slate-500">km</p>
          </div>
        </div>
        <p className={cx(section, 'mt-8')}>Log</p>
        {runRecords.map((r) => (
          <LogCard
            key={r.id}
            title={r.title}
            sub={`${CLUBS[r.clubId].shortName} · ${r.distanceKm} km · ${r.group} · ${r.dateLabel}`}
            onOpenEvent={() => openModal('eventJoin', r.eventId)}
          />
        ))}
      </div>
    </>
  )
}

function LogCard({
  title,
  sub,
  onOpenEvent,
}: {
  title: string
  sub: string
  onOpenEvent: () => void
}) {
  return (
    <div className={cx(card, 'mt-3 overflow-hidden')}>
      <div className="flex gap-3 p-4">
        <Avatar label="C" sm />
        <div className="min-w-0">
          <p className="font-heading font-semibold text-slate-900">{title}</p>
          <p className="mt-1 text-xs text-slate-600">{sub}</p>
        </div>
      </div>
      <div className="border-t border-slate-100 px-4 pb-4">
        <BtnOutline className="w-full !py-2.5" onClick={onOpenEvent}>
          Open event
        </BtnOutline>
      </div>
    </div>
  )
}

function ClubStrip() {
  const { activeClubId } = useRunApp()
  const club = CLUBS[activeClubId]
  return (
    <div className={cx(card, 'flex gap-3 p-4')}>
      <Avatar label={club.shortName} />
      <div className="min-w-0 text-sm">
        <p className="font-heading font-semibold text-slate-900">{club.name}</p>
        <p className="mt-1 text-slate-600">{club.intro}</p>
      </div>
    </div>
  )
}

export function PublishScreen() {
  const { closeModal } = useRunApp()
  return (
    <>
      <TopBar title="Publish" subtitle="New event" />
      <div className={pageScroll}>
        <ClubStrip />
        <FormRow icon={<Calendar className="size-4 text-orange-500" />} label="Template" value="Weekend 10K" />
        <FormRow icon={<Route className="size-4 text-orange-500" />} label="Title" value="Harbor loop" />
        <FormRow icon={<Calendar className="size-4 text-orange-500" />} label="Time" value="Sat 08:00" />
        <FormRow icon={<MapPin className="size-4 text-orange-500" />} label="Route text" value="5 km · flat" />
        <div className="mt-4">
          <p className="text-xs font-medium text-slate-500">Group options (lines)</p>
          <div className="mt-2 min-h-[72px] rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 ring-1 ring-slate-100">
            Easy · Tempo · Walk-run
          </div>
        </div>
        <p className="mt-6 text-xs font-medium text-slate-500">Meetup photo</p>
        <div className="mt-2 flex h-24 cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-sm text-slate-500">
          <Camera className="mr-2 size-5" aria-hidden />
          Add image
        </div>
        <p className="mt-6 text-xs font-medium text-slate-500">Route file</p>
        <div className="mt-2 flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-500 ring-1 ring-slate-100">
          <FileUp className="size-4" aria-hidden />
          route.gpx
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3">
          <BtnOutline onClick={closeModal}>Cancel</BtnOutline>
          <BtnPrimary onClick={closeModal}>Publish</BtnPrimary>
        </div>
      </div>
    </>
  )
}

function FormRow({
  label,
  value,
  icon,
}: {
  label: string
  value: string
  icon?: ReactNode
}) {
  return (
    <div className="mt-4">
      <p className="flex items-center gap-2 text-xs font-medium text-slate-500">
        {icon}
        {label}
      </p>
      <div className="mt-2 flex h-11 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 ring-1 ring-slate-100">
        {value}
      </div>
    </div>
  )
}

export function DashboardScreen() {
  const { closeModal } = useRunApp()
  return (
    <>
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-slate-200/90 bg-white/95 px-2 backdrop-blur-sm">
        <BackBtn onClick={closeModal} />
        <div>
          <p className="font-heading text-lg font-semibold text-slate-900">Dashboard</p>
          <p className="text-xs text-slate-500">Club scope</p>
        </div>
      </header>
      <div className={pageScroll}>
        <ClubStrip />
        <div className="mt-4 grid grid-cols-3 gap-2">
          <DashMini label="Events" value="6" />
          <DashMini label="Check-ins" value="142" />
          <DashMini label="Registrations" value="186" />
        </div>
        <p className={cx(section, 'mt-8')}>By event</p>
        <div className={cx(card, 'mt-3 flex gap-3 p-4')}>
          <Avatar label="A" sm />
          <div>
            <p className="font-heading font-semibold text-slate-900">Event A</p>
            <p className="mt-1 text-xs text-slate-600">Registrations · Check-ins</p>
          </div>
        </div>
        <div className={cx(card, 'mt-3 flex gap-3 p-4')}>
          <Avatar label="B" sm />
          <div>
            <p className="font-heading font-semibold text-slate-900">Event B</p>
            <p className="mt-1 text-xs text-slate-600">Registrations · Check-ins</p>
          </div>
        </div>
      </div>
    </>
  )
}

function DashMini({ label, value }: { label: string; value: string }) {
  return (
    <div className={cx(card, 'p-3 text-center')}>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 font-mono text-xl font-bold text-slate-900">{value}</p>
    </div>
  )
}
