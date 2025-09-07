'use client'
import { useEffect, useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';
ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend);

export default function MonthlyMis({ range='30' }) {
  const [data, setData] = useState(null);
  useEffect(()=>{
    setData(null);
    fetch(`/api/monthly?range=${range}`).then(r=>r.json()).then(d=>setData(d));
  },[range]);

  if(!data) return <div className="card animate-pulse">Loading monthly MIS...</div>;

  const cfg = {
    data: {
      labels: data.labels,
      datasets: data.datasets
    },
    options: { responsive:true }
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-2">
        <div className="small-muted">Monthly MIS</div>
        <button className="btn-ghost">View Report</button>
      </div>
      <div className="mt-2">
        <Line {...cfg} />
      </div>
    </div>
  )
}
