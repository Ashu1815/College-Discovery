import Image from 'next/image'
import Link from 'next/link'
import type { College } from '@/types/college'

function formatFees(fees: number): string {
  if (fees >= 100000) return `₹${(fees / 100000).toFixed(1)}L/yr`
  return `₹${(fees / 1000).toFixed(0)}K/yr`
}

export default function CollegeCard({ college }: { college: College }) {
  return (
    <Link
      href={`/colleges/${college.id}`}
      className="group block bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-brand-200 transition-all"
    >
      <div className="relative h-40 w-full bg-slate-100">
        {college.imageUrl ? (
          <Image
            src={college.imageUrl}
            alt={college.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-slate-400 text-sm">
            No image
          </div>
        )}
        <span className="absolute top-2 right-2 bg-white/90 text-xs font-semibold px-2 py-1 rounded-md text-slate-700">
          {college.type}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-slate-900 line-clamp-2 leading-snug group-hover:text-brand-600 transition-colors">
          {college.name}
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          {college.city}, {college.state}
        </p>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1">
            <span className="text-amber-500 text-sm">★</span>
            <span className="text-sm font-medium text-slate-700">
              {college.rating.toFixed(1)}
            </span>
          </div>
          <span className="text-sm font-semibold text-slate-800">
            {formatFees(college.feesPerYear)}
          </span>
        </div>

        <div className="flex flex-wrap gap-1 mt-3">
          {college.courses.slice(0, 2).map((course) => (
            <span
              key={course}
              className="text-[11px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full"
            >
              {course}
            </span>
          ))}
          {college.courses.length > 2 && (
            <span className="text-[11px] text-slate-400 px-1">
              +{college.courses.length - 2} more
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
