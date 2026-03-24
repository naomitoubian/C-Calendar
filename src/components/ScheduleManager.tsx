"use client";

import { useEffect, useState } from "react";
import { collection, addDoc, query, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

interface EventData {
  id: string;
  title: string;
  type: string;
  timeStart: string;
  duration: string;
  focusLevel: string;
  createdAt: string;
}

export default function ScheduleManager({ uid }: { uid: string }) {
  const [events, setEvents] = useState<EventData[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Form state
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Meeting");
  const [timeStart, setTimeStart] = useState("09:00 AM");
  const [duration, setDuration] = useState("1h");
  const [focusLevel, setFocusLevel] = useState("High Focus");

  useEffect(() => {
    if (!uid) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "users", uid, "events"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(
      q, 
      (snapshot) => {
        const fetchedEvents: EventData[] = [];
        snapshot.forEach((doc) => {
          fetchedEvents.push({ id: doc.id, ...doc.data() } as EventData);
        });
        setEvents(fetchedEvents);
        setLoading(false);
      },
      (error) => {
        console.error("Firestore listener error:", error);
        setLoading(false);
        // We handle the UI state gracefully by just showing an empty schedule if permission is denied
      }
    );

    return () => unsubscribe();
  }, [uid]);

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid) {
      setError("User ID missing. Please refresh the page.");
      return;
    }

    setIsSaving(true);
    setError(null);
    try {
      await addDoc(collection(db, "users", uid, "events"), {
        title,
        type,
        timeStart,
        duration,
        focusLevel,
        createdAt: new Date().toISOString()
      });
      setIsModalOpen(false);
      // Reset form
      setTitle("");
      setTimeStart("09:00 AM");
    } catch (err: unknown) {
      console.error("Error adding event:", err);
      if (err instanceof Error) {
        setError(err.message || "Failed to schedule event. You might need to update Firestore permissions.");
      } else {
        setError("Failed to schedule event. You might need to update Firestore permissions.");
      }
    } finally {
      setIsSaving(false);
    }
  };

  const getFocusColor = (level: string) => {
    switch (level) {
      case "High Focus": return "bg-blue-50 text-blue-700";
      case "Low Focus": return "bg-emerald-50 text-emerald-700";
      case "Break": return "bg-amber-50 text-amber-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
        <h3 className="text-lg font-bold text-slate-900">
          Upcoming Schedule
        </h3>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="text-sm font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          + Add
        </button>
      </div>

      {loading ? (
        <div className="text-sm text-slate-500 py-4 text-center">Loading schedule...</div>
      ) : events.length === 0 ? (
        <div className="text-sm text-slate-500 py-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
          No events scheduled yet. Add one to get started!
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 transition-all hover:bg-slate-100">
              <div className="flex flex-col items-center justify-center min-w-[60px] text-emerald-600 font-medium">
                <span className="text-sm">{event.timeStart.split(' ')[0]}</span>
                <span className="text-xs text-slate-500">{event.timeStart.split(' ')[1]}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-slate-900">{event.title}</h4>
                <p className="text-sm text-slate-500">{event.type} • {event.duration}</p>
              </div>
              <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${getFocusColor(event.focusLevel)}`}>
                {event.focusLevel}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Add Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Add New Event</h3>
            <form onSubmit={handleAddEvent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Event Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  placeholder="e.g. Design Sync"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                  <input 
                    type="text" 
                    value={timeStart}
                    onChange={(e) => setTimeStart(e.target.value)}
                    placeholder="10:00 AM"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Duration</label>
                  <input 
                    type="text" 
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="45m, 1h"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                  <select 
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Video Call">Video Call</option>
                    <option value="In-Person">In-Person</option>
                    <option value="Deep Work">Deep Work</option>
                    <option value="Break">Break</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Focus Required</label>
                  <select 
                    value={focusLevel}
                    onChange={(e) => setFocusLevel(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="High Focus">High Focus</option>
                    <option value="Low Focus">Low Focus</option>
                    <option value="Break">Break</option>
                  </select>
                </div>
              </div>

              {error && (
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 mt-4">
                  {error}
                </div>
              )}

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setError(null);
                  }}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isSaving}
                  className="bg-emerald-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : "Save Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
