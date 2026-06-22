export default function EmptyState({
  title = 'No colleges found',
  message = 'Try adjusting your filters or search term.',
}: {
  title?: string
  message?: string
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-3xl mb-2">🔍</div>
      <p className="font-medium text-slate-700">{title}</p>
      <p className="text-sm text-slate-500 mt-1">{message}</p>
    </div>
  )
}
