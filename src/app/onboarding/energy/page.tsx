"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function OnboardingEnergyPage() {
  const router = useRouter();
  const [selectedPeaks, setSelectedPeaks] = useState<string[]>([]);
  const [customPeaks, setCustomPeaks] = useState<string[]>([]);
  const [isAddingCustom, setIsAddingCustom] = useState(false);
  const [newCustomPeak, setNewCustomPeak] = useState("");

  const togglePeak = (peak: string) => {
    setSelectedPeaks((prev) => 
      prev.includes(peak) ? prev.filter((p) => p !== peak) : [...prev, peak]
    );
  };

  const handleAddCustom = () => {
    if (newCustomPeak.trim() !== "") {
      setCustomPeaks([...customPeaks, newCustomPeak.trim()]);
      setNewCustomPeak("");
      setIsAddingCustom(false);
    }
  };

  const removeCustomPeak = (index: number) => {
    setCustomPeaks(customPeaks.filter((_, i) => i !== index));
  };

  const handleContinue = () => {
    // End of onboarding! Navigate to dashboard.
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[var(--background)] p-6 flex flex-col items-center justify-between text-[var(--foreground)] antialiased relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-orange-100/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-yellow-100/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Progress Header */}
      <header className="w-full flex justify-between items-center py-4 relative z-10">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:shadow-md transition-shadow text-slate-500"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <div className="flex gap-2" role="progressbar" aria-valuenow={3} aria-valuemin={1} aria-valuemax={3}>
          <div className="w-8 h-1.5 rounded-full bg-[var(--primary)] text-transparent">1</div>
          <div className="w-8 h-1.5 rounded-full bg-[var(--primary)] text-transparent">2</div>
          <div className="w-8 h-1.5 rounded-full bg-[var(--primary)] shadow-[0_0_8px_rgba(134,201,142,0.5)]"></div>
        </div>
        <button className="text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider">
          Skip
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-md flex flex-col justify-center relative z-10 my-8">
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-lg mb-6 border border-orange-50">
            <span className="material-symbols-outlined text-3xl text-orange-400">wb_sunny</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-light mb-4 leading-tight tracking-tight">
            When is your brain most naturally <span className="font-medium text-orange-500">active?</span>
          </h1>
          <p className="text-slate-500 text-lg font-light mb-8 max-w-md mx-auto">
            We&apos;ll schedule your deep work during these peak hours to maximize flow.
          </p>
        </div>

        {/* Visual Selector Display */}
        <div className="relative w-48 h-48 mx-auto mb-10 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle cx="96" cy="96" r="88" fill="none" stroke="#f1f5f9" strokeWidth="12" />
            
            {/* Morning Arc */}
            <circle
              cx="96"
              cy="96"
              r="88"
              fill="none"
              stroke="#f97316" // Orange
              strokeWidth="12"
              strokeDasharray={`${2 * Math.PI * 88}`}
              strokeDashoffset={`${(2 * Math.PI * 88) * 0.75}`}
              strokeLinecap="round"
              className={`drop-shadow-lg transition-all duration-500 ease-out ${selectedPeaks.includes("morning") ? "opacity-100" : "opacity-0"}`}
              style={{
                transformOrigin: "center",
                transform: "rotate(45deg)",
              }}
            />

            {/* Afternoon Arc */}
            <circle
              cx="96"
              cy="96"
              r="88"
              fill="none"
              stroke="#3b82f6" // Blue
              strokeWidth="12"
              strokeDasharray={`${2 * Math.PI * 88}`}
              strokeDashoffset={`${(2 * Math.PI * 88) * 0.75}`}
              strokeLinecap="round"
              className={`drop-shadow-lg transition-all duration-500 ease-out ${selectedPeaks.includes("afternoon") ? "opacity-100" : "opacity-0"}`}
              style={{
                transformOrigin: "center",
                transform: "rotate(135deg)",
              }}
            />

            {/* Evening Arc */}
            <circle
              cx="96"
              cy="96"
              r="88"
              fill="none"
              stroke="#8b5cf6" // Purple
              strokeWidth="12"
              strokeDasharray={`${2 * Math.PI * 88}`}
              strokeDashoffset={`${(2 * Math.PI * 88) * 0.75}`}
              strokeLinecap="round"
              className={`drop-shadow-lg transition-all duration-500 ease-out ${selectedPeaks.includes("evening") ? "opacity-100" : "opacity-0"}`}
              style={{
                transformOrigin: "center",
                transform: "rotate(270deg)",
              }}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-3xl font-bold text-slate-800">
              {selectedPeaks.length + customPeaks.length}
            </span>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-widest mt-1">Peaks</span>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-3 w-full max-h-[40vh] overflow-y-auto pr-2 pb-8">
          <label className="relative block cursor-pointer group">
            <input
              type="checkbox"
              name="peak"
              value="morning"
              className="peer sr-only"
              onChange={() => togglePeak("morning")}
              checked={selectedPeaks.includes("morning")}
            />
            <div className="glass-panel rounded-2xl p-4 flex flex-col transition-all duration-300 peer-checked:border-orange-400 peer-checked:shadow-[0_8px_25px_-5px_rgba(251,146,60,0.2)] hover:border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Morning Peak</h3>
                  <p className="text-sm text-slate-500 font-medium">8:00 AM - 12:00 PM</p>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-colors ${selectedPeaks.includes("morning") ? "bg-orange-500 text-white" : "bg-orange-50 text-orange-500"}`}>
                  <span className="material-symbols-outlined text-[20px]">light_mode</span>
                </div>
              </div>
            </div>
          </label>

          <label className="relative block cursor-pointer group">
            <input
              type="checkbox"
              name="peak"
              value="afternoon"
              className="peer sr-only"
              onChange={() => togglePeak("afternoon")}
              checked={selectedPeaks.includes("afternoon")}
            />
            <div className="glass-panel rounded-2xl p-4 flex flex-col transition-all duration-300 peer-checked:border-blue-400 peer-checked:shadow-[0_8px_25px_-5px_rgba(59,130,246,0.2)] hover:border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Afternoon Push</h3>
                  <p className="text-sm text-slate-500 font-medium">1:00 PM - 5:00 PM</p>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-colors ${selectedPeaks.includes("afternoon") ? "bg-blue-500 text-white" : "bg-blue-50 text-blue-500"}`}>
                  <span className="material-symbols-outlined text-[20px]">wb_twilight</span>
                </div>
              </div>
            </div>
          </label>

          <label className="relative block cursor-pointer group">
            <input
              type="checkbox"
              name="peak"
              value="evening"
              className="peer sr-only"
              onChange={() => togglePeak("evening")}
              checked={selectedPeaks.includes("evening")}
            />
            <div className="glass-panel rounded-2xl p-4 flex flex-col transition-all duration-300 peer-checked:border-purple-400 peer-checked:shadow-[0_8px_25px_-5px_rgba(168,85,247,0.2)] hover:border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Night Owl</h3>
                  <p className="text-sm text-slate-500 font-medium">8:00 PM - 12:00 AM</p>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-colors ${selectedPeaks.includes("evening") ? "bg-purple-500 text-white" : "bg-purple-50 text-purple-500"}`}>
                  <span className="material-symbols-outlined text-[20px]">dark_mode</span>
                </div>
              </div>
            </div>
          </label>

          {/* Custom Peaks */}
          {customPeaks.map((customPeak, index) => (
            <div key={index} className="glass-panel rounded-2xl p-4 flex flex-col transition-all duration-300 border-[var(--primary)] shadow-[0_8px_25px_-5px_rgba(134,201,142,0.2)]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">{customPeak}</h3>
                  <p className="text-sm text-[var(--primary)] font-medium">Custom Peak Time</p>
                </div>
                <button 
                  onClick={() => removeCustomPeak(index)}
                  className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
            </div>
          ))}

          {/* Add Custom Peak Trigger */}
          {isAddingCustom ? (
            <div className="glass-panel rounded-2xl p-4 flex flex-col gap-3 transition-all border border-slate-200">
              <input
                type="text"
                placeholder="E.g., Early Morning (5 AM - 7 AM)"
                value={newCustomPeak}
                onChange={(e) => setNewCustomPeak(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddCustom()}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all"
                autoFocus
              />
              <div className="flex gap-2 w-full">
                <button
                  onClick={handleAddCustom}
                  disabled={newCustomPeak.trim() === ""}
                  className="flex-1 bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] disabled:bg-slate-300 disabled:cursor-not-allowed py-2 rounded-lg font-semibold text-sm transition-all"
                >
                  Add Custom Peak
                </button>
                <button
                  onClick={() => {
                    setIsAddingCustom(false);
                    setNewCustomPeak("");
                  }}
                  className="flex-1 bg-slate-100 text-slate-600 hover:bg-slate-200 py-2 rounded-lg font-semibold text-sm transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={() => setIsAddingCustom(true)}
              className="glass-panel rounded-2xl p-4 flex items-center justify-center transition-all hover:bg-white/90 border-dashed border-2 border-slate-200 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-slate-500 hover:text-[var(--primary)] transition-colors">
                <span className="material-symbols-outlined text-[20px]">add</span>
                <span className="font-semibold text-sm">Add custom peak</span>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer Action */}
      <footer className="w-full py-6 relative z-10 bg-gradient-to-t from-[var(--background)] via-[var(--background)] to-transparent">
        <button
          onClick={handleContinue}
          disabled={selectedPeaks.length === 0 && customPeaks.length === 0}
          className={`w-full py-4 rounded-full font-semibold text-lg transition-all transform active:scale-[0.98] shadow-lg flex items-center justify-center gap-2 ${
            selectedPeaks.length > 0 || customPeaks.length > 0
              ? "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] shadow-[var(--primary)]/30"
              : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
          }`}
        >
          <span>Complete Setup</span>
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
        </button>
      </footer>
    </div>
  );
}
