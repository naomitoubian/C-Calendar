"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function OnboardingSyncPage() {
  const router = useRouter();
  const [calendarConnected, setCalendarConnected] = useState(false);
  const [appleConnected, setAppleConnected] = useState(false);
  const [notionConnected, setNotionConnected] = useState(false);
  const [notesConnected, setNotesConnected] = useState(false);
  const [customApps, setCustomApps] = useState<{name: string, connected: boolean}[]>([]);
  const [isAddingApp, setIsAddingApp] = useState(false);
  const [newAppName, setNewAppName] = useState("");
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const handleAddCustomApp = () => {
    if (newAppName.trim() !== "") {
      setCustomApps([...customApps, { name: newAppName.trim(), connected: true }]);
      setNewAppName("");
      setIsAddingApp(false);
    }
  };

  const toggleCustomApp = (index: number) => {
    const updatedApps = [...customApps];
    updatedApps[index].connected = !updatedApps[index].connected;
    setCustomApps(updatedApps);
  };

  const handleContinue = () => {
    router.push("/onboarding/energy");
  };

  return (
    <div className="min-h-screen bg-[var(--background)] p-6 flex flex-col items-center justify-between text-[var(--foreground)] antialiased relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[10%] right-[-10%] w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-[var(--primary)]/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Progress Header */}
      <header className="w-full flex justify-between items-center py-4 relative z-10">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:shadow-md transition-shadow text-slate-500"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <div className="flex gap-2" role="progressbar" aria-valuenow={2} aria-valuemin={1} aria-valuemax={3}>
          <div className="w-8 h-1.5 rounded-full bg-[var(--primary)] text-transparent">1</div>
          <div className="w-8 h-1.5 rounded-full bg-[var(--primary)] shadow-[0_0_8px_rgba(134,201,142,0.5)]"></div>
          <div className="w-8 h-1.5 rounded-full bg-slate-200 text-transparent">3</div>
        </div>
        <button className="text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider">
          Skip
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-md flex flex-col justify-center relative z-10 my-8">
        <div className="text-center mb-10 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-lg mb-6 border border-slate-50">
            <span className="material-symbols-outlined text-3xl text-blue-500">sync</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-light mb-4 leading-tight tracking-tight">
            Bring your <span className="font-medium text-blue-600">world</span> together.
          </h1>
          <p className="text-slate-500 text-lg font-light mb-8 max-w-md mx-auto">
            Connect your existing tools so C-Cal can build your perfect day automatically.
          </p>
        </div>

        {/* Integration Options */}
        <div className="space-y-4 w-full">
          {/* Calendar Sync */}
          <div className="glass-panel rounded-2xl p-5 flex items-center justify-between transition-all hover:bg-white/90">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 shadow-sm p-2.5">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsswqIrsyR97KhnwtjwmNYw_Ro8cLITcj9_8vBD4SBcdOJTkZdYbTTShaYqNvS6K9nQ4uZLP2fV0RrYI5M_LMSOcePBkspIhv4SRRdPDve3kJ9WCGQMMp_vzj3rCXtptlSD67KEylp3cs7zI_NhZ8TkQzNwkOLWI9ayy-A8qzmSXG9LKAj9PeeC75qJvhUQpiYOj9sMMgM8MY6rqqWB9G4zpzYqYIA_LbKVBXLJOS3NTht7rWXzMEpZ3PGG50U9iW5dBMyg07Vpfs"
                  alt="Google Calendar"
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Google Calendar</h3>
                <p className="text-xs text-slate-500 font-medium">Auto-import events & meetings</p>
              </div>
            </div>
            {calendarConnected ? (
              <button
                onClick={() => setCalendarConnected(false)}
                className="bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 shadow-sm transition-all"
              >
                <span className="material-symbols-outlined text-[16px]">check</span>
                Connected
              </button>
            ) : (
              <button
                onClick={() => setCalendarConnected(true)}
                className="bg-[var(--foreground)] text-white hover:bg-slate-700 px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-blue-900/10 transition-all font-sans tracking-wide"
              >
                Connect
              </button>
            )}
          </div>

          {/* Apple Calendar */}
          <div className="glass-panel rounded-2xl p-5 flex items-center justify-between transition-all hover:bg-white/90">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-slate-700">
                <span className="material-symbols-outlined text-2xl">event</span>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Apple Calendar</h3>
                <p className="text-xs text-slate-500 font-medium">Auto-import events & meetings</p>
              </div>
            </div>
            {appleConnected ? (
              <button
                onClick={() => setAppleConnected(false)}
                className="bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 shadow-sm transition-all"
              >
                <span className="material-symbols-outlined text-[16px]">check</span>
                Connected
              </button>
            ) : (
              <button
                onClick={() => setAppleConnected(true)}
                className="bg-[var(--foreground)] text-white hover:bg-slate-700 px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-blue-900/10 transition-all font-sans tracking-wide"
              >
                Connect
              </button>
            )}
          </div>

          {/* Notion */}
          <div className="glass-panel rounded-2xl p-5 flex items-center justify-between transition-all hover:bg-white/90">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-slate-700">
                <span className="material-symbols-outlined text-2xl">description</span>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Notion</h3>
                <p className="text-xs text-slate-500 font-medium">Sync tasks & project blocks</p>
              </div>
            </div>
            {notionConnected ? (
              <button
                onClick={() => setNotionConnected(false)}
                className="bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 shadow-sm transition-all"
              >
                <span className="material-symbols-outlined text-[16px]">check</span>
                Connected
              </button>
            ) : (
              <button
                onClick={() => setNotionConnected(true)}
                className="bg-[var(--foreground)] text-white hover:bg-slate-700 px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-blue-900/10 transition-all font-sans tracking-wide"
              >
                Connect
              </button>
            )}
          </div>

          {/* Notes App */}
          <div className="glass-panel rounded-2xl p-5 flex items-center justify-between transition-all hover:bg-white/90">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-slate-700">
                <span className="material-symbols-outlined text-2xl">edit_note</span>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Notes App</h3>
                <p className="text-xs text-slate-500 font-medium">Import quick thoughts & to-dos</p>
              </div>
            </div>
            {notesConnected ? (
              <button
                onClick={() => setNotesConnected(false)}
                className="bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 shadow-sm transition-all"
              >
                <span className="material-symbols-outlined text-[16px]">check</span>
                Connected
              </button>
            ) : (
              <button
                onClick={() => setNotesConnected(true)}
                className="bg-[var(--foreground)] text-white hover:bg-slate-700 px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-blue-900/10 transition-all font-sans tracking-wide"
              >
                Connect
              </button>
            )}
          </div>

          {/* Custom Linked Apps */}
          {customApps.map((app, index) => (
            <div key={index} className="glass-panel rounded-2xl p-5 flex items-center justify-between transition-all hover:bg-white/90">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 shadow-sm text-slate-700">
                  <span className="material-symbols-outlined text-2xl">apps</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">{app.name}</h3>
                  <p className="text-xs text-slate-500 font-medium">Custom Integration</p>
                </div>
              </div>
              {app.connected ? (
                <button
                  onClick={() => toggleCustomApp(index)}
                  className="bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 shadow-sm transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">check</span>
                  Connected
                </button>
              ) : (
                <button
                  onClick={() => toggleCustomApp(index)}
                  className="bg-[var(--foreground)] text-white hover:bg-slate-700 px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-blue-900/10 transition-all font-sans tracking-wide"
                >
                  Connect
                </button>
              )}
            </div>
          ))}

          {/* Link Custom App */}
          {isAddingApp ? (
            <div className="glass-panel rounded-2xl p-4 flex flex-col gap-3 transition-all hover:bg-white/90 border border-slate-200">
              <input
                type="text"
                placeholder="Enter app name (e.g. Asana)"
                value={newAppName}
                onChange={(e) => setNewAppName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddCustomApp()}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                autoFocus
              />
              <div className="flex gap-2 w-full">
                <button
                  onClick={handleAddCustomApp}
                  disabled={newAppName.trim() === ""}
                  className="flex-1 bg-blue-500 text-white hover:bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed py-2 rounded-lg font-semibold text-sm transition-all"
                >
                  Add App
                </button>
                <button
                  onClick={() => {
                    setIsAddingApp(false);
                    setNewAppName("");
                  }}
                  className="flex-1 bg-slate-100 text-slate-600 hover:bg-slate-200 py-2 rounded-lg font-semibold text-sm transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={() => setIsAddingApp(true)}
              className="glass-panel rounded-2xl p-4 flex items-center justify-center transition-all hover:bg-white/90 border-dashed border-2 border-slate-200 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-slate-500 hover:text-blue-500 transition-colors">
                <span className="material-symbols-outlined text-[20px]">add_link</span>
                <span className="font-semibold text-sm">Link a different app</span>
              </div>
            </div>
          )}

          {/* Notifications */}
          <div className="glass-panel rounded-2xl p-5 flex items-center justify-between transition-all hover:bg-white/90">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0 shadow-sm text-orange-500">
                <span className="material-symbols-outlined text-2xl">notifications_active</span>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Smart Alerts</h3>
                <p className="text-xs text-slate-500 font-medium">Gentle nudges & focus prompts</p>
              </div>
            </div>
            
            {/* Custom Toggle Switch */}
            <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
              <input
                type="checkbox"
                id="notifications-toggle"
                name="notifications"
                className="peer absolute block w-6 h-6 rounded-full bg-white border-4 border-slate-300 appearance-none cursor-pointer transition-all duration-300 left-0 checked:left-6 checked:border-[var(--primary)]"
                checked={notificationsEnabled}
                onChange={() => setNotificationsEnabled(!notificationsEnabled)}
              />
              <label
                htmlFor="notifications-toggle"
                className={`block overflow-hidden h-6 rounded-full cursor-pointer transition-colors duration-300 ${
                  notificationsEnabled ? "bg-[var(--primary)]" : "bg-slate-300"
                }`}
              ></label>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50/50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
          <span className="material-symbols-outlined text-blue-500 text-[20px] mt-0.5">lock</span>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            We use end-to-end encryption. C-Cal only reads free/busy times to find optimal focus blocks and never stores meeting details.
          </p>
        </div>
      </main>

      {/* Footer Action */}
      <footer className="w-full py-6 relative z-10 bg-gradient-to-t from-[var(--background)] via-[var(--background)] to-transparent">
        <button
          onClick={handleContinue}
          className="w-full bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] py-4 rounded-full font-semibold text-lg transition-all transform active:scale-[0.98] shadow-lg shadow-[var(--primary)]/30 flex items-center justify-center gap-2"
        >
          <span>Continue</span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
}
