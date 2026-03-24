"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateProfile } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { auth, storage } from "@/lib/firebase/config";
import ImageCropper from "@/components/ImageCropper";

export default function OnboardingSetupPage() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewURL, setPreviewURL] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  // Cropping State
  const [cropModalImageSrc, setCropModalImageSrc] = useState<string | null>(null);

  const startCrop = (file: File) => {
    // We create an Object URL to pass to the cropper
    const url = URL.createObjectURL(file);
    setCropModalImageSrc(url);
  };

  const handleCropDone = (croppedFile: File) => {
    setSelectedFile(croppedFile);
    setPreviewURL(URL.createObjectURL(croppedFile));
    setCropModalImageSrc(null);
  };

  const handleCropCancel = () => {
    setCropModalImageSrc(null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      startCrop(e.target.files[0]);
    }
  };

  const handleContinue = async () => {
    setIsSubmitting(true);
    try {
      if (!auth.currentUser) throw new Error("No authenticated user");

      let photoURLToSave = "";

      // 1. Upload photo if one was selected
      if (selectedFile) {
        const uniqueFileName = `${Date.now()}_${selectedFile.name}`;
        const fileRef = ref(storage, `avatars/${auth.currentUser.uid}/${uniqueFileName}`);
        await uploadBytes(fileRef, selectedFile);
        photoURLToSave = await getDownloadURL(fileRef);
      }

      // 2. Update auth profile
      await updateProfile(auth.currentUser, {
        displayName: displayName.trim() || "Guest",
        photoURL: photoURLToSave || auth.currentUser.photoURL || "",
      });
      
      // Navigate to the next onboarding step
      router.push("/onboarding/profile");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Something went wrong saving your profile. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] p-6 flex flex-col items-center justify-between text-[var(--foreground)] antialiased relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[var(--primary)]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[var(--gold)]/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Progress Header */}
      <header className="w-full flex justify-between items-center py-4 relative z-10">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:shadow-md transition-shadow text-slate-500"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <button className="text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider">
          Skip
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-md flex flex-col justify-center relative z-10 my-8">
        <div className="text-center mb-10 animate-fade-in-up">
          <label 
            className={`inline-flex flex-col items-center justify-center cursor-pointer group mb-6 relative rounded-full transition-all duration-300 border-4 ${
              isDragging ? "border-[var(--primary)] scale-110 shadow-lg" : "border-white hover:scale-105 hover:shadow-md"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className={`flex items-center justify-center w-24 h-24 rounded-full shadow-inner overflow-hidden relative transition-colors ${
              isDragging ? "bg-blue-50" : "bg-slate-100"
            }`}>
              {previewURL ? (
                <img src={previewURL} alt="Avatar Preview" className="w-full h-full object-cover" />
              ) : (
                <span className={`material-symbols-outlined text-4xl mt-2 transition-colors ${isDragging ? "text-[var(--primary)]" : "text-slate-400"}`}>add_a_photo</span>
              )}
              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-white text-[20px]">upload</span>
              </div>
            </div>
            <input 
              type="file" 
              accept="image/*" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30" 
              onChange={handleFileChange} 
              onClick={(e) => (e.target as HTMLInputElement).value = ""}
            />
          </label>
          <h1 className="text-3xl md:text-4xl font-light mb-4 leading-tight tracking-tight">
            Let&apos;s personalize your <span className="font-medium text-[var(--primary)]">C-Cal</span>
          </h1>
          <p className="text-slate-500 text-lg font-light mb-8 max-w-md mx-auto">
            How should we address you?
          </p>
        </div>

        {/* Input Form */}
        <div className="space-y-6 w-full px-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-700 ml-1">What is your name?</label>
            <input
              type="text"
              placeholder="e.g. Naomi"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && displayName.trim() && !isSubmitting) {
                  handleContinue();
                }
              }}
              className="w-full bg-white/60 backdrop-blur-sm border border-slate-200 rounded-2xl px-5 py-4 text-slate-800 text-lg focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-all shadow-sm"
            />
          </div>
        </div>
      </main>

      {/* Footer Action */}
      <footer className="w-full py-6 relative z-10 bg-gradient-to-t from-[var(--background)] via-[var(--background)] to-transparent">
        <button
          onClick={handleContinue}
          disabled={!displayName.trim() || isSubmitting}
          className={`w-full py-4 rounded-full font-semibold text-lg transition-all transform active:scale-[0.98] shadow-lg flex items-center justify-center gap-2 ${
            displayName.trim()
              ? "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] shadow-[var(--primary)]/30"
              : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
          }`}
        >
          <span>{isSubmitting ? "Saving..." : "Continue"}</span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
      </footer>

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
