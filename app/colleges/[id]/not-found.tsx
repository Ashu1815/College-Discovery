import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <div className="text-4xl mb-4">🎓</div>
      <h2 className="text-xl font-semibold text-slate-900">College not found</h2>
      <p className="text-slate-500 mt-2 text-sm">
        This college doesn&apos;t exist or may have been removed.
      </p>
      <Link
        href="/colleges"
        className="inline-block mt-6 px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 transition-colors"
      >
        Back to all colleges
      </Link>
    </div>
  )
}
