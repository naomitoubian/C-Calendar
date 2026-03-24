"use client";

import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

export default function ActionItems({ uid }: { uid: string }) {
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduled, setScheduled] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleScheduleBreak = async () => {
    if (!uid) {
      setError("User ID missing. Try refreshing the page.");
      return;
    }
    
    setIsScheduling(true);
    setError(null);
    try {
      await addDoc(collection(db, "users", uid, "events"), {
        title: "Cognitive Recovery Break",
        type: "Break",
        timeStart: "03:00 PM",
        duration: "30m",
        focusLevel: "Break",
        createdAt: new Date().toISOString()
      });
      setScheduled(true);
    } catch (err: unknown) {
      console.error("Error scheduling break:", err);
      if (err instanceof Error) {
        setError(err.message || "Failed to schedule break. You may not have permission.");
      } else {
        setError("Failed to schedule break. You may not have permission.");
      }
    } finally {
      setIsScheduling(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4 mb-4">
        Recommended Actions
      </h3>
      <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 flex gap-4">
        <div className="text-amber-600 mt-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
        </div>
        <div>
          <h4 className="font-semibold text-amber-900">High Cognitive Load Detected</h4>
          <p className="text-sm text-amber-700 mt-1">
            You have 4 back-to-back meetings this afternoon. Consider blocking out 30 minutes for a break or moving one meeting to tomorrow.
          </p>
          
          {scheduled ? (
            <div className="mt-3 text-sm font-medium text-emerald-700 flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Break scheduled for 3:00 PM
            </div>
          ) : (
            <>
              <button 
                onClick={handleScheduleBreak}
                disabled={isScheduling}
                className="mt-3 text-sm font-medium bg-white text-amber-700 px-3 py-1.5 rounded-lg border border-amber-200 hover:bg-amber-100 transition-colors shadow-sm disabled:opacity-50"
              >
                {isScheduling ? "Scheduling..." : "Schedule Break"}
              </button>
              {error && (
                <div className="mt-2 text-xs text-red-600 font-medium">
                  {error}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
