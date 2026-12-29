import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { getTransactions } from '../api/transactions'

export function useTransactions(page) {
  return useQuery({
    queryKey: ['transactions', page],
    queryFn: () => getTransactions(page),
    placeholderData: keepPreviousData,
    retry: (failureCount, error) => error.status !== 404 && failureCount < 1,
  })
}
