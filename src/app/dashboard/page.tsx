"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, User, updateProfile } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { auth, storage } from "@/lib/firebase/config";
import ImageCropper from "@/components/ImageCropper";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [dashboardAvatar, setDashboardAvatar] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  
  // Cropping State
  const [cropModalImageSrc, setCropModalImageSrc] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser?.photoURL) {
        setDashboardAvatar(currentUser.photoURL);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const startCrop = (file: File) => {
    const url = URL.createObjectURL(file);
    setCropModalImageSrc(url);
  };

  const handleCropDone = (croppedFile: File) => {
    setCropModalImageSrc(null);
    // 0. Optimistic UI update instantly!
    const tempURL = URL.createObjectURL(croppedFile);
    setDashboardAvatar(tempURL);
    // 1. Process and upload
    processAvatarFile(croppedFile);
  };

  const handleCropCancel = () => {
    setCropModalImageSrc(null);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        startCrop(file);
      } else {
        alert("Please drop a valid image file.");
      }
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    startCrop(e.target.files[0]);
  };

  const processAvatarFile = async (file: File) => {
    if (!user) return;
    
    setIsUploadingAvatar(true);
    try {
      // 1. Upload to Firebase Storage
      const uniqueFileName = `${Date.now()}_${file.name}`;
      const fileRef = ref(storage, `avatars/${user.uid}/${uniqueFileName}`);
      await uploadBytes(fileRef, file);
      const photoURL = await getDownloadURL(fileRef);

      // 2. Update Auth Profile
      await updateProfile(user, { photoURL });
      
      // 3. Force re-render with new data (update local state)
      setDashboardAvatar(photoURL);
    } catch (error) {
      console.error("Error updating avatar:", error);
      alert("Failed to update avatar. Please try again.");
    } finally {
      setIsUploadingAvatar(false);
    }
  };
  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col text-[var(--foreground)] antialiased relative overflow-hidden pb-20">
      {/* Decorative background meshes */}
      <div className="absolute top-[-5%] right-[-5%] w-64 h-64 bg-[var(--primary)]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-[20%] left-[-10%] w-72 h-72 bg-blue-100/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[10%] w-64 h-64 bg-yellow-100/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <header className="px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-slate-100 shadow-sm">
        <div className="flex items-center gap-3">
          <label 
            className={`w-12 h-12 rounded-full bg-slate-200 overflow-hidden ring-2 ring-white shadow-sm border border-slate-100 relative cursor-pointer group flex-shrink-0 transition-transform ${isUploadingAvatar ? 'opacity-50' : ''} ${isDragging ? "scale-110 ring-[var(--primary)] border-[var(--primary)]" : "hover:scale-105"}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <img
              alt="User avatar"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              src={dashboardAvatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuAgr99J5Htzv1pVJJ-XZX7zHr3ApzqaOXZ3av8JpCMTAzxpKiySvqnqI_yo4EMFyEbfp1N79u9QySOGnKVNoVyvHdrcUmCVp7pFu2ycbgVRUJzD8nyl8hbrm4sT7TE2MMZ4hc2zW68vNKcRcoao6FmMZrLfQH9qYDTeNW_fNaz4Kf5_m20B7ey-RD3uTDKAda7g0qO3X5wWMjMwlwM_gr-45lG6vDOqFwZPiRmFfZYCj-pJ4eTi-Mjiybdwxezw4Wm7UFN4ixJpfUQ"}
            />
            {/* Hover overlay hint */}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              {isUploadingAvatar ? (
                <span className="material-symbols-outlined text-white text-[16px] animate-spin">sync</span>
              ) : (
                <span className="material-symbols-outlined text-white text-[16px]">add_a_photo</span>
              )}
            </div>
            <input 
              type="file" 
              accept="image/*" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30" 
              onChange={handleAvatarChange}
              onClick={(e) => (e.target as HTMLInputElement).value = ""}
              disabled={isUploadingAvatar}
            />
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white pointer-events-none"></div>
          </label>
          <div>
            <h1 className="text-xl font-semibold text-slate-800">Morning, {user?.displayName ? user.displayName.split(" ")[0] : "Guest"}</h1>
            <p className="text-xs text-slate-500 font-medium">Ready for deep focus?</p>
          </div>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 transition shadow-inner">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      {/* Smart Queue */}
      <section className="px-6 mt-6 relative z-10">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Smart Queue</h2>
          <span className="text-xs text-[var(--primary)] font-bold bg-[var(--primary)]/10 px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            High Energy
          </span>
        </div>

        {/* Horizontal Scroll */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6 snap-x">
          
          {/* Active Task Card */}
          <div className="min-w-[280px] sm:min-w-[300px] glass-panel rounded-3xl p-5 snap-center relative border-2 border-[var(--primary)] shadow-[0_10px_30px_-10px_rgba(134,201,142,0.3)] transform transition hover:-translate-y-1">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--primary)]/10 rounded-bl-full rounded-tr-3xl pointer-events-none"></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-[var(--primary)]/20 text-[var(--primary)] flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">terminal</span>
              </div>
              <span className="text-xs font-bold text-white bg-[var(--primary)] px-2.5 py-1 rounded-full shadow-sm">UP NEXT</span>
            </div>
            <h3 className="text-lg font-bold text-slate-800 leading-tight mb-1 relative z-10">
              Finish API Integration
            </h3>
            <p className="text-sm text-slate-500 mb-5 relative z-10">Deep Work • Requires high focus</p>
            <div className="flex justify-between items-center relative z-10">
              <span className="text-2xl font-light text-slate-800 tracking-tight">
                45<span className="text-sm font-medium text-slate-400 ml-1">min</span>
              </span>
              <button 
                onClick={() => alert("Starting Deep Work timer for 'Finish API Integration'")}
                className="bg-slate-900 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:bg-slate-800 transition transform active:scale-95"
              >
                <span className="material-symbols-outlined">play_arrow</span>
              </button>
            </div>
          </div>

          {/* Queued Task Card */}
          <div className="min-w-[280px] sm:min-w-[300px] glass-panel rounded-3xl p-5 snap-center opacity-80 transition hover:opacity-100 hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">edit_document</span>
              </div>
              <span className="text-xs font-bold text-slate-400 border border-slate-200 px-2.5 py-1 rounded-full bg-white">QUEUED</span>
            </div>
            <h3 className="text-lg font-bold text-slate-800 leading-tight mb-1">
              Draft PRD Document
            </h3>
            <p className="text-sm text-slate-500 mb-5">Writing • Medium focus</p>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-light text-slate-800 tracking-tight">
                30<span className="text-sm font-medium text-slate-400 ml-1">min</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Today's Arc (Schedule) */}
      <section className="mt-6 px-6 relative z-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Today&apos;s Arc</h2>
          <button className="text-[var(--primary)] font-bold text-xs flex items-center gap-1 hover:underline">
            <span className="material-symbols-outlined text-[14px]">edit</span> Adjust
          </button>
        </div>

        <div className="relative border-l-2 border-slate-100 ml-3 space-y-8 pb-8">
          
          {/* Completed Event */}
          <div className="relative pl-6 opacity-60">
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-200 border-[3px] border-white shadow-sm flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div>
            </div>
            <div className="flex items-baseline gap-3 mb-1">
              <span className="text-xs font-bold text-slate-400">08:00</span>
              <h3 className="text-base font-semibold text-slate-500 line-through decoration-slate-300">Morning Review & Triage</h3>
            </div>
            <p className="text-xs text-slate-400">Completed in 25 mins • +15 XP</p>
          </div>

          {/* Current Event */}
          <div className="relative pl-6">
            <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-[var(--primary)]/20 border-2 border-white shadow-sm flex items-center justify-center animate-pulse">
              <div className="w-2.5 h-2.5 bg-[var(--primary)] rounded-full"></div>
            </div>
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-sm font-black text-[var(--primary)]">09:00</span>
              <h3 className="text-lg font-bold text-slate-800">Finish API Integration</h3>
            </div>
            <div className="bg-gradient-to-r from-[var(--primary)]/10 to-transparent p-3 rounded-r-xl border-l-[3px] border-[var(--primary)]">
              <p className="text-sm text-slate-700 font-medium flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-[var(--primary)]">bolt</span>
                Deep Work • Protected Time
              </p>
            </div>
          </div>

          {/* Active Flow Line (Gradient) */}
          <div className="absolute left-[-2px] top-[70px] w-[2px] h-[80px] bg-gradient-to-b from-slate-200 via-[var(--primary)] to-slate-100 z-0"></div>

          {/* Upcoming Event */}
          <div className="relative pl-6">
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-slate-300 shadow-sm"></div>
            <div className="flex items-baseline gap-3 mb-1">
              <span className="text-xs font-bold text-slate-500">10:30</span>
              <h3 className="text-base font-semibold text-slate-800">Team Standup</h3>
            </div>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">videocam</span> Google Meet
            </p>
          </div>

          {/* Break Event */}
          <div className="relative pl-6">
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-50 border-2 border-blue-200 shadow-sm"></div>
            <div className="flex items-baseline gap-3 mb-1">
              <span className="text-xs font-bold text-slate-500">11:00</span>
              <h3 className="text-base font-semibold text-slate-800">Cognitive Recovery</h3>
            </div>
            <div className="bg-blue-50/50 p-2 rounded-lg border border-blue-100 mt-2 flex items-center justify-between">
              <p className="text-xs text-blue-600 font-medium">Recommended: 15m Walk</p>
              <button 
                onClick={() => alert("Starting 15 minute guided walking recovery...")}
                className="text-xs font-bold text-blue-700 bg-white px-2 py-1 rounded shadow-sm hover:bg-blue-50 transition-colors"
              >
                Start
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Cropper Modal Overlay */}
      {cropModalImageSrc && (
        <ImageCropper
          imageSrc={cropModalImageSrc}
          onCropDone={handleCropDone}
          onCropCancel={handleCropCancel}
        />
      )}
    </div>
  );
}
