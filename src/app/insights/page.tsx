"use client";

import Link from "next/link";

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col text-[var(--foreground)] antialiased relative overflow-hidden pb-24">
      {/* Decorative background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-100/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[20%] left-[-10%] w-72 h-72 bg-rose-100/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <header className="px-6 pt-12 pb-6 flex justify-between items-center relative z-10">
        <div>
          <h1 className="text-3xl font-light text-slate-800 tracking-tight leading-tight">Insights</h1>
          <p className="text-xs text-slate-400 font-medium tracking-wide uppercase mt-1">
            Oct 12 — Wellness Report
          </p>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm text-slate-500 hover:bg-slate-50 transition border border-slate-100">
          <span className="material-symbols-outlined text-[20px]">calendar_today</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="px-6 relative z-10 flex-1 overflow-y-auto no-scrollbar space-y-6 pb-12">
        
        {/* Cognitive Load Chart */}
        <section className="glass-panel rounded-3xl p-6 border-slate-100/50 hover:shadow-[0_15px_30px_-10px_rgba(30,41,59,0.05)] transition-all">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Cognitive Load</h2>
            <div className="flex gap-3">
              <span className="flex items-center text-[10px] text-slate-500 font-medium">
                <div className="w-2 h-2 rounded-full bg-[var(--accent-terracotta)] mr-1.5 shadow-sm"></div> 
                Load
              </span>
              <span className="flex items-center text-[10px] text-slate-500 font-medium">
                <div className="w-2 h-2 rounded-full bg-[var(--forest-green)] mr-1.5 shadow-sm"></div> 
                Capacity
              </span>
            </div>
          </div>
          
          <div className="h-32 w-full relative">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-30 mt-2 mb-2 z-0">
              <div className="border-b border-dashed border-slate-300 w-full h-0"></div>
              <div className="border-b border-dashed border-slate-300 w-full h-0"></div>
              <div className="border-b border-dashed border-slate-300 w-full h-0"></div>
            </div>
            {/* Visual SVG Placeholder resembling the stitched design */}
            <svg className="w-full h-full absolute top-0 left-0 drop-shadow-sm z-10" preserveAspectRatio="none" viewBox="0 0 100 40">
              <defs>
                <linearGradient id="gradCap" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "var(--forest-green)", stopOpacity: 0.2 }}></stop>
                  <stop offset="100%" style={{ stopColor: "var(--forest-green)", stopOpacity: 0 }}></stop>
                </linearGradient>
                <linearGradient id="gradLoad" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "var(--accent-terracotta)", stopOpacity: 0.2 }}></stop>
                  <stop offset="100%" style={{ stopColor: "var(--accent-terracotta)", stopOpacity: 0 }}></stop>
                </linearGradient>
              </defs>
              <path d="M0,25 C15,25 25,10 50,12 C75,14 85,20 100,18 V40 H0 Z" fill="url(#gradCap)" opacity="0.4"></path>
              <path d="M0,25 C15,25 25,10 50,12 C75,14 85,20 100,18" fill="none" stroke="var(--forest-green)" strokeWidth="0.8" strokeLinecap="round"></path>
              <path d="M0,30 C15,28 30,35 50,22 C70,10 85,15 100,10 V40 H0 Z" fill="url(#gradLoad)" opacity="0.4"></path>
              <path d="M0,30 C15,28 30,35 50,22 C70,10 85,15 100,10" fill="none" stroke="var(--accent-terracotta)" strokeWidth="0.8" strokeLinecap="round"></path>
            </svg>
          </div>
          <div className="flex justify-between mt-3 px-1 relative z-10">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <span key={day} className="text-[10px] text-slate-400 font-medium tracking-wide">
                {day}
              </span>
            ))}
          </div>
        </section>

        {/* Burnout Risk Projection */}
        <section className="glass-panel rounded-3xl p-6 border-slate-100/50 flex flex-col items-center hover:shadow-[0_15px_30px_-10px_rgba(30,41,59,0.05)] transition-all">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest w-full mb-6 text-center">Burnout Risk Projection</h2>
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="96" cy="96" r="88" fill="none" stroke="#F1F5F9" strokeWidth="12" strokeLinecap="round"></circle>
              {/* Stroke Dash array corresponds to circumference: 2 * PI * 88 = ~552. 18% is ~100. offset=452 */}
              <circle 
                cx="96" 
                cy="96" 
                r="88" 
                fill="none" 
                stroke="var(--primary)" 
                strokeDasharray="552" 
                strokeDashoffset="452" 
                strokeWidth="12" 
                strokeLinecap="round"
                className="drop-shadow-sm opacity-90 transition-all duration-1000 ease-out"
              ></circle>
            </svg>
            <div className="absolute flex flex-col items-center text-center">
              <span className="text-5xl font-light text-slate-800 tracking-tighter">18<span className="text-xl font-medium text-slate-400 align-top">%</span></span>
              <span className="text-[10px] font-bold text-[var(--forest-green)] uppercase tracking-widest mt-2 bg-[var(--primary)]/10 px-3 py-1 rounded-full border border-[var(--primary)]/20 shadow-sm">Sustainable</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 text-center mt-6 max-w-[80%] leading-relaxed">
            Your pacing is optimal. Suggest maintaining current workload for the next 48 hours.
          </p>
        </section>

        {/* Habit Infrastructure */}
        <section className="glass-panel rounded-3xl p-6 border-slate-100/50 hover:shadow-[0_15px_30px_-10px_rgba(30,41,59,0.05)] transition-all">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-6">Habit Infrastructure</h2>
          <div className="grid grid-cols-3 gap-4">
            
            {/* Hydration */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="28" fill="none" stroke="#EFF6FF" strokeWidth="4"></circle>
                  <circle cx="32" cy="32" r="28" fill="none" stroke="#93C5FD" strokeDasharray="175" strokeDashoffset="40" strokeWidth="4" strokeLinecap="round" className="group-hover:strokeDashoffset-[20] transition-all duration-500"></circle>
                </svg>
                <span className="material-symbols-outlined absolute text-blue-400 text-xl group-hover:scale-110 transition-transform">water_drop</span>
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-slate-700">Hydration</p>
                <p className="text-[10px] text-slate-400 font-medium">4 day streak</p>
              </div>
            </div>

            {/* Meals */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="28" fill="none" stroke="#FFFBEB" strokeWidth="4"></circle>
                  <circle cx="32" cy="32" r="28" fill="none" stroke="#FCD34D" strokeDasharray="175" strokeDashoffset="85" strokeWidth="4" strokeLinecap="round" className="group-hover:strokeDashoffset-[40] transition-all duration-500"></circle>
                </svg>
                <span className="material-symbols-outlined absolute text-amber-400 text-xl group-hover:scale-110 transition-transform">restaurant</span>
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-slate-700">Meals</p>
                <p className="text-[10px] text-slate-400 font-medium">On track</p>
              </div>
            </div>

            {/* Movement */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="28" fill="none" stroke="#F0FDF4" strokeWidth="4"></circle>
                  <circle cx="32" cy="32" r="28" fill="none" stroke="#86EFAC" strokeDasharray="175" strokeDashoffset="20" strokeWidth="4" strokeLinecap="round" className="group-hover:strokeDashoffset-[0] transition-all duration-500"></circle>
                </svg>
                <span className="material-symbols-outlined absolute text-emerald-400 text-xl group-hover:scale-110 transition-transform">directions_walk</span>
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-slate-700">Movement</p>
                <p className="text-[10px] text-slate-400 font-medium">6 day streak</p>
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}
