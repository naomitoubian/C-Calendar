"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function WelcomePage() {
  const router = useRouter();

  const handleGetStarted = () => {
    // Navigate to the next onboarding step
    router.push("/onboarding/setup");
  };

  return (
    <div className="min-h-screen flex flex-col justify-between text-[#333333] antialiased overflow-hidden bg-[#FDFCFB]">
      {/* Subtle texture gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />

      {/* Header Section */}
      <header className="pt-20 pb-8 text-center relative z-10">
        <h1 className="font-serif text-3xl tracking-[0.3em] uppercase text-[var(--forest-green)]">
          C-Cal
        </h1>
      </header>

      {/* Hero Art Section */}
      <main className="flex-grow flex flex-col items-center justify-center px-8 relative z-10">
        <div className="relative w-full max-w-sm flex items-center justify-center animate-[float_6s_ease-in-out_infinite] drop-shadow-2xl">
          <Image
            alt="Nature Background"
            className="w-80 h-80 object-cover rounded-[2rem] shadow-xl"
            src="/nature_background.png"
            width={320}
            height={320}
            priority
          />
        </div>
      </main>

      {/* Content and Action Section */}
      <footer className="px-10 pb-20 text-center relative z-10">
        {/* Messaging */}
        <div className="mb-12">
          <h2 className="font-serif text-4xl mb-6 leading-tight tracking-tight">
            Welcome to C-Cal
          </h2>
          <p className="font-sans text-base font-light leading-relaxed opacity-60 px-8">
            The first cognitive scheduler designed for refined focus and natural flow.
          </p>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mb-10">
          <span className="h-1.5 w-6 rounded-full bg-[var(--forest-green)]"></span>
          <span className="h-1.5 w-1.5 rounded-full bg-slate-200"></span>
          <span className="h-1.5 w-1.5 rounded-full bg-slate-200"></span>
          <span className="h-1.5 w-1.5 rounded-full bg-slate-200"></span>
        </div>

        {/* Primary Action */}
        <div className="flex flex-col items-center">
          <button
            onClick={handleGetStarted}
            className="w-full max-w-xs bg-[var(--forest-green)] text-[#FDFCFB] font-sans py-4 px-8 rounded-full text-sm tracking-widest uppercase transition-all duration-300 hover:opacity-90 active:scale-95 shadow-lg shadow-[var(--forest-green)]/20"
          >
            Get Started
          </button>

          {/* Subtle login link for returning users */}
          <button 
            onClick={() => router.push("/")}
            className="mt-6 text-xs font-sans tracking-wide text-[#333333] opacity-40 uppercase hover:opacity-100 transition-opacity"
          >
            Already have an account? Sign In
          </button>
        </div>
      </footer>
    </div>
  );
}
