import type { QuotationRecord } from '../types/quotation-record.types'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})

export function formatQuotationCurrency(amount: number): string {
  return currencyFormatter.format(amount)
}

// Local reference until quotations get server-issued numbers from D1.
export function formatQuotationReference(quotation: Pick<QuotationRecord, 'id'>): string {
  return `LOCAL-${quotation.id.slice(0, 8).toUpperCase()}`
}

export function formatDateTime(isoString: string): string {
  return new Date(isoString).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
