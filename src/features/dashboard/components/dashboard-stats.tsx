import type { JSX } from 'react'
import { CheckCircle2, CircleAlert, Clock3, FileText } from 'lucide-react'

import { StatCard, type StatCardProps } from '@/components/common/stat-card'

import type { Quotation, QuotationStatus } from '../types/quotation.types'

interface DashboardStatsProps {
  quotes: Quotation[]
}

function countByStatus(quotes: Quotation[], status: QuotationStatus): string {
  return String(quotes.filter((quote) => quote.status === status).length)
}

export function DashboardStats({ quotes }: DashboardStatsProps): JSX.Element {
  const stats: StatCardProps[] = [
    {
      label: 'Total quotations',
      value: String(quotes.length),
      note: 'All recorded quotations',
      icon: FileText,
    },
    {
      label: 'Accepted',
      value: countByStatus(quotes, 'Accepted'),
      note: 'Approved by customers',
      icon: CheckCircle2,
    },
    {
      label: 'Pending approval',
      value: countByStatus(quotes, 'Pending'),
      note: 'Awaiting customer response',
      icon: Clock3,
    },
    {
      label: 'Draft quotations',
      value: countByStatus(quotes, 'Draft'),
      note: 'Work in progress',
      icon: CircleAlert,
    },
  ]

  return (
    <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </section>
  )
}
