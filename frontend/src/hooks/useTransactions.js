import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { getTransactions } from '../api/transactions'

export function useTransactions(page, budgetId) {
  return useQuery({
    queryKey: ['transactions', budgetId, page],
    queryFn: () => getTransactions(page, budgetId),
    placeholderData: keepPreviousData,
    retry: (failureCount, error) => error.status !== 404 && failureCount < 1,
  })
}
