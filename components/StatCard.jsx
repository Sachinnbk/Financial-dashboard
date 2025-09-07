'use client'
export default function StatCard({title, value, delta, icon}) {
  return (
    <div className="card flex items-center gap-3">
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-50 text-red-600 font-bold">{icon ?? '✦'}</div>
      <div className="flex-1">
        <div className="small-muted">{title}</div>
        <div className="stat-value mt-1">{value}</div>
      </div>
      <div className={"text-sm " + (delta && delta.startsWith('-') ? 'text-red-500' : 'text-green-600')}>{delta}</div>
    </div>
  )
}
