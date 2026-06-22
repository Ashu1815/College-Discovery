import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'

function formatFees(fees: number): string {
  if (fees >= 100000) return `₹${(fees / 100000).toFixed(1)}L per year`
  return `₹${(fees / 1000).toFixed(0)}K per year`
}

export default async function CollegeDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const college = await prisma.college.findUnique({
    where: { id: params.id },
    include: { reviews: { orderBy: { createdAt: 'desc' } } },
  }).catch(() => null)

  if (!college) {
    notFound()
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <Link href="/colleges" className="text-sm text-brand-600 hover:text-brand-700">
        ← Back to all colleges
      </Link>

      <div className="mt-4 relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden bg-slate-100">
        {college.imageUrl ? (
          <Image src={college.imageUrl} alt={college.name} fill className="object-cover" />
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400">No image</div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{college.name}</h1>
          <p className="text-slate-500 mt-1">{college.city}, {college.state} · Est. {college.establishedYear}</p>
        </div>
        <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-lg">
          <span className="text-amber-500">★</span>
          <span className="font-semibold text-slate-800">{college.rating.toFixed(1)}</span>
          <span className="text-xs text-slate-500">({college.reviews.length} reviews)</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        <StatCard label="Type" value={college.type} />
        <StatCard label="Fees / Year" value={formatFees(college.feesPerYear)} />
        <StatCard label="Avg Placement" value={`₹${college.placementAvgLPA} LPA`} />
        <StatCard label="Top Placement" value={`₹${college.placementTopLPA} LPA`} />
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-2">Overview</h2>
        <p className="text-slate-600 leading-relaxed">{college.description}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Courses Offered</h2>
        <div className="flex flex-wrap gap-2">
          {college.courses.map((course) => (
            <span
              key={course}
              className="text-sm bg-brand-50 text-brand-700 px-3 py-1.5 rounded-full"
            >
              {course}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Placements</h2>
        <div className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wide">Average Package</p>
            <p className="text-xl font-bold text-slate-900 mt-1">₹{college.placementAvgLPA} LPA</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wide">Highest Package</p>
            <p className="text-xl font-bold text-slate-900 mt-1">₹{college.placementTopLPA} LPA</p>
          </div>
        </div>
      </section>

      <section className="mt-8 mb-12">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">
          Student Reviews ({college.reviews.length})
        </h2>
        {college.reviews.length === 0 ? (
          <p className="text-sm text-slate-500">No reviews yet for this college.</p>
        ) : (
          <div className="space-y-3">
            {college.reviews.map((review) => (
              <div key={review.id} className="bg-white border border-slate-200 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm text-slate-800">{review.authorName}</span>
                  <span className="text-amber-500 text-sm">★ {review.rating.toFixed(1)}</span>
                </div>
                <p className="text-sm text-slate-600 mt-2">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 text-center">
      <p className="text-[11px] text-slate-500 uppercase tracking-wide">{label}</p>
      <p className="text-sm font-semibold text-slate-900 mt-1">{value}</p>
    </div>
  )
}
