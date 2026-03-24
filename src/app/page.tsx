"use client";

import { onAuthStateChanged, User } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase/config";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  const checkOnboardingStatus = async (uid: string) => {
    try {
      const docRef = doc(db, "users", uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists() && docSnap.data().isOnboarded) {
        router.replace("/dashboard");
      } else {
        router.replace("/welcome");
      }
    } catch (error) {
      console.error("Error fetching onboarding status:", error);
      router.replace("/welcome");
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await checkOnboardingStatus(currentUser.uid);
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6 text-slate-500 bg-[var(--background)]">
        <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-[var(--primary)] animate-spin"></div>
      </div>
    );
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      if (isRegistering) {
        const { createUserWithEmailAndPassword } = await import("firebase/auth");
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const newUser = userCredential.user;
        
        // Create the user profile in Firestore
        await setDoc(doc(db, "users", newUser.uid), {
          email: newUser.email,
          name: email.split("@")[0],
          role: "Individual User",
          isOnboarded: false,
          createdAt: new Date().toISOString()
        });
        
        router.replace("/welcome");
      } else {
        const { signInWithEmailAndPassword } = await import("firebase/auth");
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setAuthError(err.message);
      } else {
        setAuthError("Failed to authenticate");
      }
    }
  };

  if (!user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] p-6 relative overflow-hidden">
        {/* Decorative background elements matching the sophisticated C-Cal brand */}
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-[var(--primary)]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-[var(--gold)]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="glass-panel p-8 rounded-3xl w-full max-w-sm relative z-10">
          <div className="text-center mb-8">
             <h1 className="font-serif text-2xl tracking-[0.2em] uppercase text-[var(--forest-green)] mb-2">
                C-Cal
             </h1>
            <h2 className="text-xl font-medium text-slate-800">
              {isRegistering ? "Create your account" : "Welcome back"}
            </h2>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:bg-white transition-all text-sm font-medium"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:bg-white transition-all text-sm font-medium"
                placeholder="••••••••"
              />
            </div>

            {authError && (
              <div className="bg-red-50 text-red-500 text-xs px-3 py-2 rounded-lg border border-red-100 font-medium">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[var(--forest-green)] text-white font-medium py-3 px-4 rounded-full mt-4 hover:bg-[var(--primary-dark)] transition-transform active:scale-95 shadow-lg shadow-[var(--forest-green)]/20"
            >
              {isRegistering ? "Create Account" : "Sign In"}
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setAuthError("");
              }}
              className="text-slate-500 hover:text-[var(--forest-green)] font-medium transition-colors"
            >
              {isRegistering ? "Already have an account? Sign in" : "Need an account? Sign up"}
            </button>
          </div>
        </div>
      </main>
    );
  }

  // Fallback while redirecting
  return (
    <div className="flex min-h-screen items-center justify-center p-6 text-slate-500 bg-[var(--background)]">
      <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-[var(--primary)] animate-spin"></div>
    </div>
  );
}