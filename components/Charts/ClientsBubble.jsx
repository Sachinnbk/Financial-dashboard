'use client'
import { useEffect, useState } from 'react';
import { Chart as ChartJS, LinearScale, PointElement, Tooltip, Legend } from 'chart.js';
import { Bubble } from 'react-chartjs-2';
ChartJS.register(LinearScale, PointElement, Tooltip, Legend);

export default function ClientsBubble({ range='7' }) {
  const [data, setData] = useState(null);
  useEffect(()=>{
    setData(null);
    fetch(`/api/clients?range=${range}`).then(r=>r.json()).then(d=>setData(d));
  },[range]);

  if(!data) return <div className="card animate-pulse">Loading clients chart...</div>;

  const cfg = {
    datasets: data.datasets
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-2">
        <div className="small-muted">Clients</div>
        <div className="flex items-center gap-2">
          <button className="btn-ghost">Download Report</button>
        </div>
      </div>
      <div className="mt-2">
        <Bubble data={{datasets: cfg.datasets}} />
      </div>
    </div>
  )
}
