import type { JSX } from 'react'
import { Plus } from 'lucide-react'

interface DashboardWelcomeProps {
  onCreateQuotation: () => void
}

export function DashboardWelcome({ onCreateQuotation }: DashboardWelcomeProps): JSX.Element {
  return (
    <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
      <div>
        <p className="mb-1 text-xs font-medium text-[#b17c3d]">BUSINESS OVERVIEW</p>
        <h2 className="text-2xl font-semibold tracking-tight text-[#202c45]">Good morning!</h2>
        <p className="mt-1 text-sm text-gray-500">Here's what's happening with your business.</p>
      </div>
      <button
        type="button"
        onClick={onCreateQuotation}
        className="flex items-center justify-center gap-2 rounded-lg bg-[#263d63] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1d304f]"
      >
        <Plus size={16} /> Create quotation
      </button>
    </section>
  )
}
