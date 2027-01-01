export type QuotationStatus = 'Accepted' | 'Pending' | 'Draft'

export interface Quotation {
  id: string
  client: string
  project: string
  date: string
  amount: number
  status: QuotationStatus
}
