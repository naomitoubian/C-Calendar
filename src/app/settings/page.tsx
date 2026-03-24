"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase/config";
import { signOut } from "firebase/auth";

export default function SettingsPage() {
  const router = useRouter();
  const [deepWorkProtect, setDeepWorkProtect] = useState(false);
  const [appleCalendar, setAppleCalendar] = useState(false);
  const [slackSync, setSlackSync] = useState(true);
  const [appleHealth, setAppleHealth] = useState(false);
  const [hydrationReminder, setHydrationReminder] = useState(true);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col text-[var(--foreground)] antialiased relative overflow-hidden pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center justify-between px-4 py-4 max-w-lg mx-auto w-full">
          <button 
            onClick={() => router.back()}
            className="p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-500"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-slate-800">Settings</h1>
          <button className="p-2 rounded-full hover:bg-slate-100 transition-colors text-[var(--forest-green)] font-bold text-sm">
            Save
          </button>
        </div>
      </div>

      <main className="flex-1 w-full max-w-lg mx-auto pb-8 px-4 pt-4">
        {/* Profile Card */}
        <div className="glass-panel rounded-2xl p-6 mb-8 flex flex-col items-center">
          <div className="relative mb-4 group cursor-pointer">
            <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-[var(--primary)]/20 transition-all group-hover:ring-[var(--primary)]/40">
              <img
                alt="Portrait"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgr99J5Htzv1pVJJ-XZX7zHr3ApzqaOXZ3av8JpCMTAzxpKiySvqnqI_yo4EMFyEbfp1N79u9QySOGnKVNoVyvHdrcUmCVp7pFu2ycbgVRUJzD8nyl8hbrm4sT7TE2MMZ4hc2zW68vNKcRcoao6FmMZrLfQH9qYDTeNW_fNaz4Kf5_m20B7ey-RD3uTDKAda7g0qO3X5wWMjMwlwM_gr-45lG6vDOqFwZPiRmFfZYCj-pJ4eTi-Mjiybdwxezw4Wm7UFN4ixJpfUQ"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-[var(--gold)] text-white rounded-full p-1.5 border-2 border-white flex items-center justify-center">
              <span className="material-symbols-outlined text-sm font-bold">star</span>
            </div>
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-1">Alex Mercer</h2>
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--gold)]/10 text-[var(--gold)] text-xs font-bold uppercase tracking-wide border border-[var(--gold)]/20 shadow-sm">
            Elite Plan Member
          </div>
        </div>

        {/* Cognitive Profile Settings */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-2">
            Cognitive Profile
          </h3>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden divide-y divide-slate-100">
            
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors group text-left">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center border border-orange-100">
                  <span className="material-symbols-outlined">bolt</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-800">Peak Energy Hours</p>
                  <p className="text-sm text-[var(--forest-green)] font-semibold">08:00 AM - 12:00 PM</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </button>

            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center border border-blue-100">
                    <span className="material-symbols-outlined">timer</span>
                  </div>
                  <span className="font-semibold text-slate-800">Focus Duration</span>
                </div>
                <span className="text-sm font-bold text-slate-800 bg-slate-100 px-2 py-1 rounded">45m</span>
              </div>
              <div className="pl-14 pr-2">
                <input
                  type="range"
                  min="15"
                  max="90"
                  defaultValue="45"
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[var(--primary)]"
                />
                <div className="flex justify-between mt-1 text-xs text-slate-400 font-medium tracking-wide">
                  <span>15m</span>
                  <span>90m</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center border border-purple-100">
                  <span className="material-symbols-outlined">shield_lock</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-800">Deep Work Protect</span>
                  <span className="text-xs text-slate-500 font-medium">Block notifications during focus</span>
                </div>
              </div>
              {/* Custom Toggle Switch */}
              <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input
                  type="checkbox"
                  id="deep-work-toggle"
                  className="peer absolute block w-6 h-6 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0 checked:left-6 checked:border-[var(--primary)]"
                  checked={deepWorkProtect}
                  onChange={() => setDeepWorkProtect(!deepWorkProtect)}
                />
                <label
                  htmlFor="deep-work-toggle"
                  className={`block overflow-hidden h-6 rounded-full cursor-pointer transition-colors duration-300 ${
                    deepWorkProtect ? "bg-[var(--primary)]" : "bg-slate-300"
                  }`}
                ></label>
              </div>
            </div>

          </div>
        </div>

        {/* Integrations */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-2">
            Integrations
          </h3>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden divide-y divide-slate-100">
            
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center p-2 shadow-sm">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsswqIrsyR97KhnwtjwmNYw_Ro8cLITcj9_8vBD4SBcdOJTkZdYbTTShaYqNvS6K9nQ4uZLP2fV0RrYI5M_LMSOcePBkspIhv4SRRdPDve3kJ9WCGQMMp_vzj3rCXtptlSD67KEylp3cs7zI_NhZ8TkQzNwkOLWI9ayy-A8qzmSXG9LKAj9PeeC75qJvhUQpiYOj9sMMgM8MY6rqqWB9G4zpzYqYIA_LbKVBXLJOS3NTht7rWXzMEpZ3PGG50U9iW5dBMyg07Vpfs" alt="Google Calendar" className="w-6 h-6 object-contain" />
                </div>
                <span className="font-semibold text-slate-800">Google Calendar</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--forest-green)] font-bold text-sm bg-green-50 px-3 py-1 rounded-full border border-green-100">
                <span>Connected</span>
                <span className="material-symbols-outlined text-[16px]">check</span>
              </div>
            </button>

            <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center p-2 shadow-sm">
                  <span className="material-symbols-outlined text-red-500">calendar_month</span>
                </div>
                <span className="font-semibold text-slate-800">Apple Calendar</span>
              </div>
              {/* Custom Toggle Switch */}
              <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input
                  type="checkbox"
                  id="apple-cal-toggle"
                  className="peer absolute block w-6 h-6 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0 checked:left-6 checked:border-[var(--primary)]"
                  checked={appleCalendar}
                  onChange={() => setAppleCalendar(!appleCalendar)}
                />
                <label
                  htmlFor="apple-cal-toggle"
                  className={`block overflow-hidden h-6 rounded-full cursor-pointer transition-colors duration-300 ${
                    appleCalendar ? "bg-[var(--primary)]" : "bg-slate-300"
                  }`}
                ></label>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center p-2 shadow-sm">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCIbql253-dp9Fw65UhgfJ3nI_PnlCIo89k6joTfsJWtFiqe2lqHB9sTvRmLbB9FInjnxV1ljobSfi6kkmlp3WcRvCMWe1IX-G_HWIOvtXQjJGUNYO7E6g-Ks7SWhxSbVpr-9UaT_g56XZ-434aQh3035eDVgw8grbGuRCq0kh_vEYO4j7W73BbNaLZ9cbemEfWCoofYULkIYxBNfQFnEowUba8TgbORyks2Ev8b7wy5sLEQ9ien9Nw0UDM8lYVGgPT5u6GQ5kGMg" alt="Slack" className="w-6 h-6 object-contain" />
                </div>
                <span className="font-semibold text-slate-800">Slack Status Sync</span>
              </div>
              {/* Custom Toggle Switch */}
              <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input
                  type="checkbox"
                  id="slack-toggle"
                  className="peer absolute block w-6 h-6 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0 checked:left-6 checked:border-[var(--primary)]"
                  checked={slackSync}
                  onChange={() => setSlackSync(!slackSync)}
                />
                <label
                  htmlFor="slack-toggle"
                  className={`block overflow-hidden h-6 rounded-full cursor-pointer transition-colors duration-300 ${
                    slackSync ? "bg-[var(--primary)]" : "bg-slate-300"
                  }`}
                ></label>
              </div>
            </div>

          </div>
        </div>

        {/* Action Button & Footer Info */}
        <div className="flex flex-col items-center justify-center mt-12 gap-4">
          <p className="text-xs text-slate-400 font-medium tracking-wide">
            App Version 2.4.1 (Build 890)
          </p>
          <button 
            onClick={handleLogout}
            className="text-rose-500 hover:text-rose-700 font-bold text-sm bg-rose-50 px-6 py-2 rounded-full border border-rose-100 transition-colors"
          >
            Log Out
          </button>
        </div>

      </main>
    </div>
  );
}
