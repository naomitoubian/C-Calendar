"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const CAPACITY_PROFILES = [
  { id: "hyperfocus", title: "Hyperfocus-Prone", description: "Enters deep states of sustained attention, often losing track of time but achieving massive output." },
  { id: "diffuse", title: "Diffuse Attention", description: "Maintains a broad, scattered awareness. Better at juggling multiple inputs lightly than drilling down." },
  { id: "cyclical", title: "Cyclical Energy Thinker", description: "Experiences distinct peaks and troughs in energy throughout the day or week." },
  { id: "consistent", title: "Consistent Processor", description: "Maintains a steady, even burn of energy and focus over long periods." }
];

export default function OnboardingCapacityPage() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<string[]>([]);

  const toggleProfile = (id: string) => {
    setProfiles((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (profiles.length > 0) {
      router.push("/onboarding/emotion");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] p-6 flex flex-col items-center justify-between text-[var(--foreground)] antialiased relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-100/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-orange-100/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Progress Header */}
      <header className="w-full flex justify-between items-center py-4 relative z-10">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:shadow-md transition-shadow text-slate-500"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <div className="flex gap-2" role="progressbar" aria-valuenow={3} aria-valuemin={1} aria-valuemax={5}>
          <div className="w-8 h-1.5 rounded-full bg-[var(--primary)] shadow-[0_0_8px_rgba(134,201,142,0.5)]"></div>
          <div className="w-8 h-1.5 rounded-full bg-[var(--primary)] shadow-[0_0_8px_rgba(134,201,142,0.5)]"></div>
          <div className="w-8 h-1.5 rounded-full bg-[var(--primary)] shadow-[0_0_8px_rgba(134,201,142,0.5)]"></div>
          <div className="w-8 h-1.5 rounded-full bg-slate-200"></div>
          <div className="w-8 h-1.5 rounded-full bg-slate-200"></div>
        </div>
        <button className="text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider">
          Skip
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-md flex flex-col justify-center relative z-10 my-8">
        <div className="text-center mb-10 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-lg mb-6 border border-slate-50">
            <span className="material-symbols-outlined text-3xl text-purple-400">battery_charging_full</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-light mb-4 leading-tight tracking-tight">
            What is your brain&apos;s <span className="font-medium text-purple-500">attention &amp; energy</span> capacity?
          </h1>
          <p className="text-slate-500 text-lg font-light mb-8 max-w-md mx-auto">
            This will allow us to estimate and manage appropriate session lengths for you.
          </p>
        </div>

        {/* Selection Options */}
        <div className="space-y-4 w-full max-h-[50vh] overflow-y-auto pr-2 pb-8">
          {CAPACITY_PROFILES.map((prof) => {
            const isSelected = profiles.includes(prof.id);
            return (
              <label key={prof.id} className="relative block cursor-pointer group">
                <input
                  type="checkbox"
                  name="cognitive_capacity"
                  value={prof.id}
                  className="peer sr-only"
                  onChange={() => toggleProfile(prof.id)}
                  checked={isSelected}
                />
                <div className="glass-panel rounded-2xl p-5 flex items-start gap-4 transition-all duration-300 peer-checked:border-purple-400 peer-checked:shadow-[0_8px_25px_-5px_rgba(168,85,247,0.2)] peer-checked:-translate-y-1 hover:border-slate-300">
                  <div
                    className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isSelected ? "border-purple-500 bg-purple-500" : "border-slate-300"
                    }`}
                  >
                    <div
                      className={`w-3 h-3 rounded-sm bg-white transition-transform ${
                        isSelected ? "scale-100" : "scale-0"
                      }`}
                    ></div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-1">{prof.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {prof.description}
                    </p>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </main>

      {/* Footer Action */}
      <footer className="w-full py-6 relative z-10 bg-gradient-to-t from-[var(--background)] via-[var(--background)] to-transparent">
        <button
          onClick={handleContinue}
          disabled={profiles.length === 0}
          className={`w-full py-4 rounded-full font-semibold text-lg transition-all transform active:scale-[0.98] shadow-lg flex items-center justify-center gap-2 ${
            profiles.length > 0
              ? "bg-purple-500 text-white hover:bg-purple-600 shadow-purple-500/30"
              : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
          }`}
        >
          <span>Continue</span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
        <p className="text-center text-xs text-slate-400 mt-4 flex items-center justify-center gap-1">
          <span className="material-symbols-outlined text-[14px]">lock</span>
          Your selection is private and can be changed anytime in settings.
        </p>
      </footer>
    </div>
  );
}
