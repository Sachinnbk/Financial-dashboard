'use client'
import { useEffect, useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend } from 'chart.js';
import { Chart } from 'react-chartjs-2';
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend);

export default function SipBusiness({ range='7' }) {
  const [data, setData] = useState(null);
  useEffect(()=>{
    setData(null);
    fetch(`/api/sip?range=${range}`).then(r=>r.json()).then(d=>setData(d));
  },[range]);

  if(!data) return <div className="card animate-pulse">Loading SIP business...</div>;

  const cfg = {
    data: {
      labels: data.labels,
      datasets: [
        { type: 'bar', label: 'SIP Amount', data: data.bar, yAxisID: 'y' },
        { type: 'line', label: 'SIP Growth', data: data.line, yAxisID: 'y' }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      scales: { y: { beginAtZero: true } }
    }
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-2">
        <div className="small-muted">SIP Business Chart</div>
        <button className="btn-ghost">View Report</button>
      </div>
      <div className="mt-2">
        <Chart {...cfg} />
      </div>
    </div>
  )
}
