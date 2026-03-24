"use client";

import Link from "next/link";

export default function ToolkitPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col text-[var(--foreground)] antialiased relative overflow-hidden pb-24">
      {/* Decorative background Elements */}
      <div className="absolute top-[5%] left-[-10%] w-[500px] h-[500px] bg-purple-100/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-72 h-72 bg-blue-100/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <header className="px-6 pt-12 pb-6 relative z-10">
        <h1 className="text-3xl font-light text-slate-800 tracking-tight leading-tight mb-2">
          Need a <span className="font-semibold text-purple-600">boost?</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium pr-8">
          Select a tool to help you bridge the gap between intention and action.
        </p>
      </header>

      {/* Tools Grid */}
      <main className="px-6 relative z-10 flex-1 overflow-y-auto no-scrollbar pb-10">
        <div className="grid grid-cols-2 gap-4">
          
          {/* Card 1: Dopamine Menu */}
          <Link href="/toolkit/dopamine-menu" className="glass-panel p-5 rounded-3xl flex flex-col justify-between aspect-square group hover:-translate-y-1 transition-all border border-purple-100/50 hover:shadow-[0_15px_30px_-10px_rgba(147,51,234,0.15)] bg-gradient-to-br from-white to-purple-50/30">
            <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[24px]">electric_bolt</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1">Spark Momentum</h3>
              <p className="text-[10px] text-slate-500 font-medium leading-relaxed uppercase tracking-wider">Quick wins to build dopamine</p>
            </div>
          </Link>

          {/* Card 2: Brain Dump */}
          <button 
            onClick={() => alert("Brain Dump intervention coming soon!")}
            className="glass-panel p-5 rounded-3xl flex flex-col justify-between aspect-square group hover:-translate-y-1 transition-all border border-blue-100/50 hover:shadow-[0_15px_30px_-10px_rgba(59,130,246,0.15)] bg-gradient-to-br from-white to-blue-50/30 text-left"
          >
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[24px]">delete_sweep</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1">Brain Dump</h3>
              <p className="text-[10px] text-slate-500 font-medium leading-relaxed uppercase tracking-wider">Clear working memory</p>
            </div>
          </button>

          {/* Card 3: Focus Sprint */}
          <Link href="/dashboard" className="glass-panel p-5 rounded-3xl flex flex-col justify-between aspect-[4/3] col-span-2 group hover:-translate-y-1 transition-all border-[var(--primary)]/30 hover:shadow-[0_15px_30px_-10px_rgba(134,201,142,0.2)] bg-gradient-to-br from-white to-[var(--primary)]/5 text-left relative overflow-hidden">
            <div className="absolute right-[-20%] top-[-20%] w-48 h-48 bg-[var(--primary)]/10 rounded-full blur-2xl group-hover:bg-[var(--primary)]/20 transition-colors"></div>
            <div className="flex justify-between items-start mb-2 relative z-10">
              <div className="w-12 h-12 rounded-full bg-[var(--primary)]/20 text-[var(--forest-green)] flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[24px]">timer</span>
              </div>
              <span className="text-[10px] font-bold text-[var(--forest-green)] bg-[var(--primary)]/20 px-2.5 py-1 rounded-full uppercase tracking-widest">Recommended</span>
            </div>
            <div className="relative z-10 z-[1] w-[70%]">
              <h3 className="font-bold text-slate-800 text-xl leading-tight mb-1">Focus Sprint</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">Bypass decision fatigue. Let C-Cal pick your next best task.</p>
            </div>
          </Link>

          {/* Card 4: Regulate */}
          <button 
            onClick={() => alert("Regulate breathing exercises coming soon!")}
            className="glass-panel p-5 rounded-3xl flex flex-col justify-between aspect-square group hover:-translate-y-1 transition-all border border-orange-100/50 hover:shadow-[0_15px_30px_-10px_rgba(249,115,22,0.15)] bg-gradient-to-br from-white to-orange-50/30 text-left"
          >
            <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[24px] text-orange-500">self_improvement</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1">Regulate</h3>
              <p className="text-[10px] text-slate-500 font-medium leading-relaxed uppercase tracking-wider">NS Reset & Breathing</p>
            </div>
          </button>

          {/* Card 5: Body Double */}
          <button 
            onClick={() => alert("Body Doubling social integration coming soon!")}
            className="glass-panel p-5 rounded-3xl flex flex-col justify-between aspect-square group hover:-translate-y-1 transition-all border border-rose-100/50 hover:shadow-[0_15px_30px_-10px_rgba(244,63,94,0.15)] bg-gradient-to-br from-white to-rose-50/30 text-left"
          >
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-[24px]">people</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1">Body Double</h3>
              <p className="text-[10px] text-slate-500 font-medium leading-relaxed uppercase tracking-wider">Find a focus partner</p>
            </div>
          </button>
        </div>
      </main>
    </div>
  );
}
