'use client'
import { useState } from 'react';

export default function NavBar({ onToggleDark }) {
  const items = ['Home','CRM','Utilities','Insurance','Assets','Mutual','Research','Transact Online','Goal GPS','Financial Planning','Wealth Report','Other'];
  const [q, setQ] = useState('');
  return (
    <header className="navbar">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="logo" style={{width:44}} onError={(e)=>{e.target.style.display='none'}} />
            <div className="text-white font-bold text-lg">Wealth Elite</div>
          </div>
          <div className="hidden lg:flex gap-3 ml-6 items-center text-sm">
            {items.map(i=> <div key={i} className="px-3 py-1 hover:opacity-90">{i}</div>)}
          </div>
        </div>

        <div className="flex-1 px-4 hidden md:block">
          <div className="max-w-xl mx-auto">
            <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="search..." className="w-full rounded-md px-3 py-2 text-sm" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button title="Toggle dark" onClick={onToggleDark} className="text-white px-2 py-1 rounded">🌓</button>
          <button title="Notifications" className="text-white px-2 py-1 rounded">🔔</button>
          <button title="Settings" className="text-white px-2 py-1 rounded">⚙️</button>
          <div className="text-white px-3 py-1 rounded bg-red-700">Logout</div>
        </div>
      </div>
    </header>
  )
}
