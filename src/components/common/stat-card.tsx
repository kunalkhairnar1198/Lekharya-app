import type { JSX } from 'react'
import type { LucideIcon } from 'lucide-react'

export interface StatCardProps {
  label: string
  value: string
  note: string
  icon: LucideIcon
}

export function StatCard({ label, value, note, icon: Icon }: StatCardProps): JSX.Element {
  return (
    <div className="rounded-xl border border-[#eaecf0] bg-white p-5">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-xs font-medium text-gray-500">{label}</p>
        <span className="rounded-lg bg-[#f1f3f7] p-2 text-[#536987]">
          <Icon size={17} />
        </span>
      </div>
      <p className="text-3xl font-semibold tracking-tight text-[#202c45]">{value}</p>
      <p className="mt-2 text-[11px] text-gray-400">{note}</p>
    </div>
  )
}
