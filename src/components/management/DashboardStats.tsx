interface Stat {
  label: string
  value: string | number
  accent?: 'default' | 'red' | 'yellow' | 'green'
}

const accentBar: Record<NonNullable<Stat['accent']>, string> = {
  default: 'bg-gray-300',
  green:   'bg-green-400',
  yellow:  'bg-yellow-400',
  red:     'bg-red-400',
}

export function DashboardStats({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="relative rounded-xl border border-gray-200 bg-white p-4 overflow-hidden">
          <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl ${accentBar[stat.accent ?? 'default']}`} />
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide leading-none">{stat.label}</p>
          <p className="mt-2.5 text-3xl font-bold text-gray-900 leading-none">{stat.value}</p>
        </div>
      ))}
    </div>
  )
}
