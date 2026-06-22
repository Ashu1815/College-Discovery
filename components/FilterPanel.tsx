'use client'

import type { CollegeFilters } from '@/types/college'

const CITIES = [
  'Delhi', 'Mumbai', 'Bengaluru', 'Pune', 'Chennai', 'Hyderabad',
  'Kolkata', 'Ludhiana', 'Chandigarh', 'Jaipur', 'Ahmedabad', 'Indore',
]

const TYPES = ['Government', 'Private', 'Deemed']

export default function FilterPanel({
  filters,
  onChange,
}: {
  filters: CollegeFilters
  onChange: (next: Partial<CollegeFilters>) => void
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
      <div>
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          City
        </label>
        <select
          value={filters.city || ''}
          onChange={(e) => onChange({ city: e.target.value || undefined })}
          className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="">All cities</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Institution Type
        </label>
        <select
          value={filters.type || ''}
          onChange={(e) => onChange({ type: e.target.value || undefined })}
          className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="">All types</option>
          {TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Max Fees (per year)
        </label>
        <select
          value={filters.maxFees ?? ''}
          onChange={(e) =>
            onChange({ maxFees: e.target.value ? Number(e.target.value) : undefined })
          }
          className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="">No limit</option>
          <option value="100000">Under ₹1L</option>
          <option value="200000">Under ₹2L</option>
          <option value="300000">Under ₹3L</option>
          <option value="450000">Under ₹4.5L</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Minimum Rating
        </label>
        <select
          value={filters.minRating ?? ''}
          onChange={(e) =>
            onChange({ minRating: e.target.value ? Number(e.target.value) : undefined })
          }
          className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="">Any rating</option>
          <option value="3">3.0+</option>
          <option value="3.5">3.5+</option>
          <option value="4">4.0+</option>
          <option value="4.5">4.5+</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Sort By
        </label>
        <select
          value={filters.sortBy ?? 'rating'}
          onChange={(e) => onChange({ sortBy: e.target.value as CollegeFilters['sortBy'] })}
          className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <option value="rating">Rating (High to Low)</option>
          <option value="feesPerYear">Fees (Low to High)</option>
          <option value="name">Name (A-Z)</option>
        </select>
      </div>

      <button
        onClick={() =>
          onChange({
            city: undefined,
            type: undefined,
            maxFees: undefined,
            minRating: undefined,
            sortBy: 'rating',
          })
        }
        className="w-full text-sm text-brand-600 font-medium hover:text-brand-700 pt-1"
      >
        Clear all filters
      </button>
    </div>
  )
}
