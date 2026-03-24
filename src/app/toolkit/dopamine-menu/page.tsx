"use client";

import { useState } from "react";
import Link from "next/link";

interface DopamineItem {
  id: string;
  category: "starters" | "mains" | "sides" | "desserts";
  title: string;
  xp: number;
  type: string;
  suggested?: boolean;
}

const INITIAL_ITEMS: DopamineItem[] = [
  // Starters
  { id: "1", category: "starters", title: "Hydrate & Stretch", xp: 15, type: "Physical" },
  { id: "2", category: "starters", title: "Clear Desk Surface", xp: 20, type: "Environment" },
  { id: "3", category: "starters", title: "One Hype Song", xp: 10, type: "Mood Shift", suggested: true },
  
  // Mains
  { id: "4", category: "mains", title: "Walk Outside", xp: 50, type: "Physical" },
  { id: "5", category: "mains", title: "Read Fiction Chapter", xp: 40, type: "Mental" },
  
  // Sides
  { id: "6", category: "sides", title: "Lo-Fi Beats", xp: 5, type: "Audio" },
  { id: "7", category: "sides", title: "Fidget Toy", xp: 5, type: "Kinesthetic" },
  
  // Desserts
  { id: "8", category: "desserts", title: "Scroll Social Media", xp: 5, type: "Digital" },
  { id: "9", category: "desserts", title: "Watch YouTube", xp: 10, type: "Digital" }
];

export default function DopamineMenuPage() {
  const [activeTab, setActiveTab] = useState<"starters" | "mains" | "sides" | "desserts">("starters");
  const [items, setItems] = useState<DopamineItem[]>(INITIAL_ITEMS);

  const activeItems = items.filter(item => item.category === activeTab);

  const getIconForType = (type: string) => {
    switch(type) {
      case "Physical": return { icon: "water_drop", color: "blue" };
      case "Environment": return { icon: "cleaning_services", color: "emerald" };
      case "Mood Shift": return { icon: "queue_music", color: "amber" };
      case "Mental": return { icon: "auto_stories", color: "purple" };
      case "Audio": return { icon: "headphones", color: "indigo" };
      case "Kinesthetic": return { icon: "toys", color: "rose" };
      case "Digital": return { icon: "smartphone", color: "slate" };
      default: return { icon: "star", color: "slate" };
    }
  };

  const handleAddItem = () => {
    const title = window.prompt(`Add a new ${activeTab.slice(0, -1)}:`);
    if (title && title.trim() !== "") {
      const newItem: DopamineItem = {
        id: Date.now().toString(),
        category: activeTab,
        title: title.trim(),
        xp: 15,
        type: "Custom"
      };
      setItems([...items, newItem]);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col text-[var(--foreground)] antialiased relative overflow-hidden pb-6">
      {/* Decorative background Elements */}
      <div className="absolute top-[0%] right-[0%] w-64 h-64 bg-amber-100/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[20%] left-[-10%] w-96 h-96 bg-rose-100/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <header className="px-6 pt-12 pb-6 relative z-10 flex items-start justify-between">
        <div>
          <Link href="/toolkit" className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-500 hover:bg-slate-100 transition shadow-inner mb-4">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <h1 className="text-3xl font-light text-slate-800 tracking-tight leading-tight mb-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-500 text-3xl">restaurant</span>
            Dopamine Menu
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            Build momentum with quick wins to spark motivation.
          </p>
        </div>
        <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center border border-amber-100 text-amber-600 shadow-sm mt-14">
          <span className="text-sm font-bold">120<span className="text-[10px] ml-0.5">xp</span></span>
        </div>
      </header>

      {/* Menu Categories (Tabs) */}
      <nav className="px-6 mb-6 relative z-10">
        <div className="flex bg-slate-100/80 p-1.5 rounded-full overflow-x-auto no-scrollbar snap-x border border-slate-200/50 shadow-inner">
          <button 
            onClick={() => setActiveTab("starters")}
            className={`flex-1 min-w-[100px] text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-full transition-all snap-center whitespace-nowrap ${
              activeTab === "starters" 
                ? "bg-white text-slate-800 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)]" 
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            Starters <span className="text-[10px] font-medium block text-slate-400 group-hover:text-slate-500">5-10m</span>
          </button>
          <button 
            onClick={() => setActiveTab("mains")}
            className={`flex-1 min-w-[100px] text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-full transition-all snap-center whitespace-nowrap ${
              activeTab === "mains" 
                ? "bg-white text-slate-800 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)]" 
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            Mains <span className="text-[10px] font-medium block text-slate-400 group-hover:text-slate-500">15m+</span>
          </button>
          <button 
            onClick={() => setActiveTab("sides")}
            className={`flex-1 min-w-[100px] text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-full transition-all snap-center whitespace-nowrap ${
              activeTab === "sides" 
                ? "bg-white text-slate-800 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)]" 
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            Sides <span className="text-[10px] font-medium block text-slate-400 group-hover:text-slate-500">Active</span>
          </button>
          <button 
            onClick={() => setActiveTab("desserts")}
            className={`flex-1 min-w-[100px] text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-full transition-all snap-center whitespace-nowrap ${
              activeTab === "desserts" 
                ? "bg-white text-slate-800 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)]" 
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            Desserts <span className="text-[10px] font-medium block text-slate-400 group-hover:text-slate-500">Passive</span>
          </button>
        </div>
      </nav>

      {/* Menu Items List */}
      <main className="px-6 relative z-10 flex-1 overflow-y-auto no-scrollbar pb-24 space-y-3">
        
        {activeItems.length === 0 ? (
          <div className="text-center text-slate-400 py-8 italic text-sm">
            No items in this category yet.
          </div>
        ) : (
          activeItems.map((item) => {
            const { icon, color } = getIconForType(item.type);
            
            return (
              <div 
                key={item.id} 
                className={`glass-panel p-4 rounded-2xl flex items-center justify-between group hover:-translate-y-0.5 transition-all cursor-pointer ${item.suggested ? `border-l-4 border-l-${color}-400` : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-${color}-50 text-${color}-500 flex items-center justify-center border border-${color}-100 group-hover:scale-105 transition-transform`}>
                    <span className="material-symbols-outlined">{icon}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 leading-tight">{item.title}</h3>
                    <p className="text-xs text-slate-500 font-medium">+{item.xp} XP • {item.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {item.suggested && (
                    <span className={`text-[10px] font-bold text-${color}-500 uppercase tracking-widest bg-${color}-50 px-2 py-1 rounded hidden sm:block`}>
                      Suggested
                    </span>
                  )}
                  <button 
                    onClick={() => alert(`Starting: ${item.title}`)}
                    className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-[var(--primary)] hover:text-white transition-colors"
                  >
                    <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                  </button>
                </div>
              </div>
            );
          })
        )}

        {/* Add New Item Button */}
        <button 
          onClick={handleAddItem}
          className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-semibold hover:bg-slate-50 transition hover:border-[var(--primary)] hover:text-[var(--primary)] flex items-center justify-center gap-2 mt-4"
        >
          <span className="material-symbols-outlined">add</span>
          Add Custom {activeTab.charAt(0).toUpperCase() + activeTab.slice(1, -1)}
        </button>

      </main>
    </div>
  );
}
