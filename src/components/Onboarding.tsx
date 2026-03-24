"use client";

import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

interface OnboardingProps {
  uid: string;
  onComplete: () => void;
}

export default function Onboarding({ uid, onComplete }: OnboardingProps) {
  const [role, setRole] = useState("Developer");
  const [workingHours, setWorkingHours] = useState("9-5");
  const [burnoutRisk, setBurnoutRisk] = useState("50");
  const [cognitiveProfile, setCognitiveProfile] = useState("Visual Thinker");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateDoc(doc(db, "users", uid), {
        role,
        workingHours,
        burnoutRisk: parseInt(burnoutRisk, 10),
        cognitiveProfile,
        isOnboarded: true,
      });
      onComplete();
    } catch (err) {
      console.error("Error saving onboarding data:", err);
      // fallback in case document doesn't exist, though we create it on signup
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 max-w-lg w-full">
        <div className="mb-8 text-center">
          <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">C</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Welcome to C-Cal</h2>
          <p className="text-slate-500 mt-2">Let&apos;s personalize your cognitive scheduling experience.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Primary Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Developer">Developer</option>
              <option value="Designer">Designer</option>
              <option value="Manager">Product Manager</option>
              <option value="Student">Student</option>
              <option value="Executive">Executive</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Typical Working Hours</label>
            <select
              value={workingHours}
              onChange={(e) => setWorkingHours(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="9-5">Standard (9 AM - 5 PM)</option>
              <option value="Flexible">Flexible / Asynchronous</option>
              <option value="Night Owl">Night Owl</option>
              <option value="Early Bird">Early Bird</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Cognitive Style</label>
            <select
              value={cognitiveProfile}
              onChange={(e) => setCognitiveProfile(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Deep Worker">Deep Worker (Long uninterrupted blocks)</option>
              <option value="Sprinter">Sprinter (Pomodoro / Short bursts)</option>
              <option value="Collaborator">Collaborator (High meeting tolerance)</option>
              <option value="Visual Thinker">Visual Thinker</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Current Stress / Burnout Risk ({burnoutRisk}%)
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={burnoutRisk}
              onChange={(e) => setBurnoutRisk(e.target.value)}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>Low Stress</span>
              <span>High Burnout</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white font-medium py-3 px-4 rounded-xl hover:bg-emerald-700 transition-colors disabled:opacity-50"
          >
            {loading ? "Saving..." : "Complete Setup"}
          </button>
        </form>
      </div>
    </div>
  );
}
