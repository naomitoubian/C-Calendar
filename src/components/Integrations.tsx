"use client";

import { useState } from "react";

export default function Integrations() {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = () => {
    setIsConnecting(true);
    // Simulate OAuth flow
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
    }, 1500);
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 text-center">
      <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 transition-colors ${isConnected ? 'bg-emerald-100' : 'bg-slate-100'}`}>
        <svg className={`w-8 h-8 ${isConnected ? 'text-emerald-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isConnected ? "M5 13l4 4L19 7" : "M13 10V3L4 14h7v7l9-11h-7z"} />
        </svg>
      </div>
      <h3 className="font-bold text-slate-900 mb-2">
        {isConnected ? "Calendar Connected" : "Connect Integrations"}
      </h3>
      <p className="text-sm text-slate-500 mb-4">
        {isConnected 
          ? "Your Google Calendar is successfully syncing with C-Cal." 
          : "Sync your Google Calendar to get personalized scheduling and cognitive insights."}
      </p>
      
      {!isConnected && (
        <button 
          onClick={handleConnect}
          disabled={isConnecting}
          className="w-full bg-slate-900 text-white font-medium py-2 px-4 rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50"
        >
          {isConnecting ? "Connecting..." : "Connect Calendar"}
        </button>
      )}
    </section>
  );
}
