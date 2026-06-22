export default function Loading() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-pulse">
      <div className="h-4 w-32 bg-slate-200 rounded mb-4" />
      <div className="h-64 sm:h-80 w-full bg-slate-200 rounded-2xl" />
      <div className="h-8 w-2/3 bg-slate-200 rounded mt-6" />
      <div className="h-4 w-1/3 bg-slate-200 rounded mt-3" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-16 bg-slate-200 rounded-xl" />
        ))}
      </div>
    </div>
  )
}
