import { useQuery, type UseQueryResult } from '@tanstack/react-query'

import { getAllQuotations, getQuotationById } from '../services/quotation.repository'
import type { QuotationRecord } from '../types/quotation-record.types'

// Detail keys sit under the list key, so invalidating ['quotations'] refreshes both.
export const quotationKeys = {
  all: ['quotations'] as const,
  detail: (id: string) => ['quotations', id] as const,
}

export function useQuotations(): UseQueryResult<QuotationRecord[]> {
  return useQuery({
    queryKey: quotationKeys.all,
    queryFn: getAllQuotations,
  })
}

export function useQuotation(id: string): UseQueryResult<QuotationRecord | null> {
  return useQuery({
    queryKey: quotationKeys.detail(id),
    // TanStack Query does not allow undefined as data, so a missing record becomes null.
    queryFn: async () => (await getQuotationById(id)) ?? null,
  })
}
