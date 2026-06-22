'use client'

import { useEffect, useState, Suspense } from 'react'
import CollegeCard from '@/components/CollegeCard'
import CollegeCardSkeleton from '@/components/CollegeCardSkeleton'
import FilterPanel from '@/components/FilterPanel'
import Pagination from '@/components/Pagination'
import ErrorState from '@/components/ErrorState'
import EmptyState from '@/components/EmptyState'
import { useUrlFilters } from '@/lib/useUrlFilters'
import type { CollegeListResponse } from '@/types/college'

function CollegesPageInner() {
  const { filters, setFilters } = useUrlFilters()
  const [data, setData] = useState<CollegeListResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [searchInput, setSearchInput] = useState(filters.search || '')

  // Debounce search input -> URL param, so we don't fire a request per keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== (filters.search || '')) {
        setFilters({ search: searchInput || undefined })
      }
    }, 400)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput])

  const fetchColleges = async () => {
    setLoading(true)
    setError(false)
    try {
      const params = new URLSearchParams()
      if (filters.search) params.set('search', filters.search)
      if (filters.city) params.set('city', filters.city)
      if (filters.type) params.set('type', filters.type)
      if (filters.maxFees) params.set('maxFees', String(filters.maxFees))
      if (filters.minRating) params.set('minRating', String(filters.minRating))
      if (filters.sortBy) params.set('sortBy', filters.sortBy)
      params.set('page', String(filters.page || 1))

      const res = await fetch(`/api/colleges?${params.toString()}`)
      if (!res.ok) throw new Error('Request failed')
      const json: CollegeListResponse = await res.json()
      setData(json)
    } catch (err) {
      console.error(err)
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchColleges()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filters.search,
    filters.city,
    filters.type,
    filters.maxFees,
    filters.minRating,
    filters.sortBy,
    filters.page,
  ])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Explore Colleges</h1>
        <p className="text-slate-500 text-sm mt-1">
          {data ? `${data.total} colleges found` : 'Search and filter to find the right fit.'}
        </p>
      </div>

      <input
        type="text"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Search by college name or city..."
        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1">
          <FilterPanel filters={filters} onChange={setFilters} />
        </aside>

        <div className="md:col-span-3">
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <CollegeCardSkeleton key={i} />
              ))}
            </div>
          )}

          {!loading && error && <ErrorState onRetry={fetchColleges} />}

          {!loading && !error && data && data.colleges.length === 0 && <EmptyState />}

          {!loading && !error && data && data.colleges.length > 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {data.colleges.map((college) => (
                  <CollegeCard key={college.id} college={college} />
                ))}
              </div>
              <Pagination
                page={data.page}
                totalPages={data.totalPages}
                onPageChange={(p) => setFilters({ page: p })}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default function CollegesPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto px-6 py-8">Loading...</div>}>
      <CollegesPageInner />
    </Suspense>
  )
}
