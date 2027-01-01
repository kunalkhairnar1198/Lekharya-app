import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from '@tanstack/react-query'

import {
  deleteQuotation,
  getAllQuotations,
  getQuotationById,
} from '../services/quotation.repository'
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

export function useDeleteQuotation(): UseMutationResult<void, Error, string> {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteQuotation,
    onSuccess: async (_data, id) => {
      // Drop the row immediately, then refetch the list to confirm.
      queryClient.setQueryData<QuotationRecord[]>(quotationKeys.all, (current) =>
        current?.filter((quotation) => quotation.id !== id),
      )
      // exact: refetching the open details page now would flash "not found".
      await queryClient.invalidateQueries({ queryKey: quotationKeys.all, exact: true })
    },
  })
}
