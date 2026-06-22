'use client'

import { useCallback, useMemo } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import type { CollegeFilters } from '@/types/college'

export function useUrlFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const filters: CollegeFilters = useMemo(() => {
    const page = Number(searchParams.get('page'))
    const maxFees = searchParams.get('maxFees')
    const minRating = searchParams.get('minRating')

    return {
      search: searchParams.get('search') || undefined,
      city: searchParams.get('city') || undefined,
      type: searchParams.get('type') || undefined,
      maxFees: maxFees ? Number(maxFees) : undefined,
      minRating: minRating ? Number(minRating) : undefined,
      page: Number.isFinite(page) && page > 0 ? page : 1,
      sortBy: (searchParams.get('sortBy') as CollegeFilters['sortBy']) || 'rating',
    }
  }, [searchParams])

  const setFilters = useCallback(
    (next: Partial<CollegeFilters>) => {
      const params = new URLSearchParams(searchParams.toString())

      const merged = { ...filters, ...next }

      // Whenever a filter (not page) changes, reset to page 1
      if (!('page' in next)) {
        merged.page = 1
      }

      Object.entries(merged).forEach(([key, value]) => {
        if (value === undefined || value === '' || value === null) {
          params.delete(key)
        } else {
          params.set(key, String(value))
        }
      })

      router.push(`${pathname}?${params.toString()}`)
    },
    [filters, pathname, router, searchParams]
  )

  return { filters, setFilters }
}
