"use client";

import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import getCroppedImg from "@/utils/cropImage";

interface ImageCropperProps {
  imageSrc: string;
  onCropDone: (croppedFile: File) => void;
  onCropCancel: () => void;
}

export default function ImageCropper({
  imageSrc,
  onCropDone,
  onCropCancel,
}: ImageCropperProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<{ x: number, y: number, width: number, height: number } | null>(null);

  const onCropComplete = useCallback((croppedArea: { x: number, y: number, width: number, height: number }, croppedAreaPixels: { x: number, y: number, width: number, height: number }) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleSave = async () => {
    try {
      if (!croppedAreaPixels) return;
      const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels, 0);
      if (croppedImage) {
        onCropDone(croppedImage);
      }
    } catch (e) {
      console.error(e);
      alert("Error cropping the image.");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white rounded-[2rem] w-full max-w-md overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">Adjust Photo</h2>
          <button
            onClick={onCropCancel}
            className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Cropper Container */}
        <div className="relative w-full h-[350px] bg-slate-900">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            cropShape="round"
            showGrid={false}
            onCropChange={setCrop}
            onCropComplete={onCropComplete}
            onZoomChange={setZoom}
          />
        </div>

        {/* Controls & Footer */}
        <div className="p-6 flex flex-col gap-8 bg-white relative z-10">
          <div className="flex items-center gap-4 px-2">
            <span className="material-symbols-outlined text-slate-400">zoom_out</span>
            <input
              type="range"
              value={zoom}
              min={1}
              max={3}
              step={0.1}
              aria-labelledby="Zoom"
              onChange={(e) => setZoom(Number(e.target.value))}
              className="flex-1 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[var(--primary)]"
            />
            <span className="material-symbols-outlined text-slate-400">zoom_in</span>
          </div>
          
          <div className="flex gap-3 w-full">
            <button
              onClick={onCropCancel}
              className="flex-1 py-4 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors tracking-wide"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-4 rounded-xl font-bold text-white bg-[var(--primary)] hover:bg-[var(--primary-dark)] shadow-lg shadow-[var(--primary)]/20 transition-all active:scale-[0.98] tracking-wide"
            >
              Save Photo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
