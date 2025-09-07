'use client'
export default function AUMCard({title, value, delta}) {
  return (
    <div className="kpi">
      <div className="flex justify-between items-start">
        <div>
          <div className="small-muted">{title}</div>
          <div className="kpi-value mt-2">{value}</div>
          <div className={"mt-2 " + (delta && delta.startsWith('-') ? 'text-red-500' : 'text-green-600')}>{delta} <span className="small-muted">MoM</span></div>
        </div>
        <div>
          <button className="btn-ghost">View Report</button>
        </div>
      </div>
    </div>
  )
}
