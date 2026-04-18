import { Compass, Play, User, Users } from 'lucide-react'

export type MainTab = 'discover' | 'run' | 'community' | 'profile'

type TabBarProps = {
  active: MainTab
  onChange: (t: MainTab) => void
}

const tabs: {
  id: MainTab
  label: string
  Icon: typeof Compass
}[] = [
  { id: 'discover', label: 'Discover', Icon: Compass },
  { id: 'run', label: 'Run', Icon: Play },
  { id: 'community', label: 'Community', Icon: Users },
  { id: 'profile', label: 'Profile', Icon: User },
]

export function TabBar({ active, onChange }: TabBarProps) {
  return (
    <nav
      className="flex min-h-[56px] w-full shrink-0 border-t border-slate-200/90 bg-white/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-md"
      aria-label="Main"
    >
      {tabs.map(({ id, label, Icon }) => {
        const isOn = active === id
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={`flex flex-1 cursor-pointer flex-col items-center justify-end gap-0.5 pb-[7px] pt-0 transition-colors duration-200 ${
              isOn ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800'
            }`}
            aria-current={isOn ? 'page' : undefined}
          >
            <Icon
              className="size-[22px] shrink-0 stroke-[2]"
              strokeWidth={isOn ? 2.25 : 2}
              aria-hidden
            />
            <span
              className={`text-[10px] font-medium leading-none tracking-wide ${isOn ? 'font-semibold' : ''}`}
            >
              {label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
