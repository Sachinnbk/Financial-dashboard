'use client'
import { useEffect, useState, useRef } from 'react';
import NavBar from '../components/NavBar';
import AUMCard from '../components/AUMCard';
import StatCard from '../components/StatCard';
import ClientsBubble from '../components/Charts/ClientsBubble';
import SipBusiness from '../components/Charts/SipBusiness';
import MonthlyMis from '../components/Charts/MonthlyMis';

import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function Page() {
  const [dark, setDark] = useState(false);
  const [range, setRange] = useState('7');
  const [overview, setOverview] = useState(null);
  const containerRef = useRef();

  useEffect(()=>{
    document.documentElement.classList.toggle('dark', dark);
  },[dark]);

  useEffect(()=>{
    setOverview(null);
    fetch(`/api/overview?range=${range}`).then(r=>r.json()).then(d=>setOverview(d));
  },[range]);

  const downloadPDF = async () => { // enhanced: supports web download and Capacitor native save

    const el = containerRef.current;
    if(!el) return;
    // Render canvas and produce a PDF blob
    const canvas = await html2canvas(el, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p','mm','a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

    // Get PDF as blob and base64
    const pdfBlob = pdf.output('blob');
    const arrayBuffer = await pdfBlob.arrayBuffer();
    const uint8 = new Uint8Array(arrayBuffer);
    let binary = '';
    for (let i = 0; i < uint8.length; i++) binary += String.fromCharCode(uint8[i]);
    const base64 = btoa(binary);

    // If running under Capacitor (native), try to save using Filesystem + Share
    try {
      // detect Capacitor presence without importing it on web builds
      const isNative = typeof window !== 'undefined' && window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
      if (isNative) {
        // dynamic import of helper that uses @capacitor/filesystem and share
        const mod = await import('../app/utils/saveFileNative.js').catch(()=>null);
        if (mod && mod.savePdfNative) {
          const filename = `financial-dashboard-${Date.now()}.pdf`;
          const res = await mod.savePdfNative(filename, base64);
          if (res && res.success) return;
        }
      }
    } catch(err) {
      console.warn('Capacitor save attempt failed', err);
    }

    // Fallback: trigger browser download
    const blob = new Blob([uint8], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'financial-dashboard.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <NavBar onToggleDark={()=>setDark(s=>!s)} />
      <main className="p-6 max-w-7xl mx-auto" ref={containerRef} id="pdf-container">
        {/* Top KPI cards */}
        <div className='mb-4 flex justify-end'><button onClick={downloadPDF} className='btn-primary'>Download PDF</button></div>
        <section className="kpi-grid mb-4">
          <AUMCard title="Current AUM" value={overview?.aum ?? '₹ 12.19 Cr'} delta={overview?.aumDelta ?? '+0.77%'} />
          <AUMCard title="Current SIP" value={overview?.sip ?? '₹ 1.39 Lakh'} delta={overview?.sipDelta ?? '+0%'} />
        </section>

        {/* Range and small stats row */}
        <section className="card mb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <button className={"range-pill " + (range==='3' ? 'bg-red-50 border-red-300' : '')} onClick={()=>setRange('3')}>3 Days</button>
                <button className={"range-pill " + (range==='7' ? 'bg-red-50 border-red-300' : '')} onClick={()=>setRange('7')}>7 Days</button>
                <button className={"range-pill " + (range==='10' ? 'bg-red-50 border-red-300' : '')} onClick={()=>setRange('10')}>10 Days</button>
                <button className={"range-pill " + (range==='30' ? 'bg-red-50 border-red-300' : '')} onClick={()=>setRange('30')}>30 Days</button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="btn-ghost">View Report</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-4">
            <StatCard title="Purchases" value={overview?.purchases ?? '0'} delta={overview?.purchasesDelta ?? '+0%'} icon="💼" />
            <StatCard title="Redemptions" value={overview?.redemptions ?? '0'} delta={overview?.redemptionsDelta ?? '-0%'} icon="🔄" />
            <StatCard title="Rejected Txns" value={overview?.rejected ?? '0'} delta={overview?.rejectedDelta ?? '-0%'} icon="🚫" />
            <StatCard title="SIP Rejections" value={overview?.sipReject ?? '0'} delta={overview?.sipRejectDelta ?? '0%'} icon="⚠️" />
            <StatCard title="New SIP" value={overview?.newSip ?? '0'} delta={overview?.newSipDelta ?? '+0%'} icon="➕" />
          </div>
        </section>

        {/* Charts grid */}
        <section className="charts-grid">
          <ClientsBubble range={range} />
          <SipBusiness range={range} />
          <MonthlyMis range={range} />
        </section>

        <div className="mt-6 text-sm text-gray-500">Built as a demo to match the requested layout.</div>
      </main>
    </div>
  )
}
