"use client";

import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "@/lib/firebase/config";

export interface UserProfileData {
    id: string;
    name?: string;
    email?: string;
    role?: string;
    cognitiveProfile?: string;
    burnoutRisk?: number;
}

export default function UserProfile() {
    const [users, setUsers] = useState<UserProfileData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setLoading(true);

        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            console.log("AUTH STATE CHANGED:", user ? user.uid : null);
            try {
                if (!user) {
                    setUsers([]);
                    setError("No user is currently signed in.");
                    setLoading(false);
                    return;
                }

                const userRef = doc(db, "users", user.uid);
                const snap = await getDoc(userRef);

                if (!snap.exists()) {
                    setUsers([]);
                    setError("No user profile found for this account in Firestore.");
                    setLoading(false);
                    return;
                }

                const data = snap.data() as Omit<UserProfileData, "id">;
                setUsers([{ id: snap.id, ...data }]);
                setError(null);
            } catch (err: unknown) {
                console.error("Error fetching current user:", err);
                setUsers([]);
                if (err instanceof Error) {
                    const errObj = err as Error & { code?: string };
                    if (errObj.code === 'permission-denied' || err.message.includes('permission')) {
                        setError("Permission denied. Update Firestore Rules to view your profile.");
                    } else {
                        setError("Failed to load the signed-in user's profile from Firestore.");
                    }
                } else {
                    setError("Failed to load the signed-in user's profile from Firestore.");
                }
            } finally {
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    if (loading) {
        return <div className="p-4 text-slate-500">Loading profile...</div>;
    }

    if (error) {
        return (
            <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm">
                {error}
            </div>
        );
    }

    if (users.length === 0) {
        return (
            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-500 text-center">
                No user profile available.
            </div>
        );
    }

    const activeUser = users[0];

    return (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900">
                {activeUser.name || "Unknown User"}
            </h3>

            <p className="text-xs text-slate-500 mb-2">
                {activeUser.role || "Individual User"}
            </p>

            {activeUser.cognitiveProfile && (
                <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 mr-2">
                    {activeUser.cognitiveProfile}
                </span>
            )}

            {activeUser.burnoutRisk !== undefined && (
                <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                    Risk: {activeUser.burnoutRisk}%
                </span>
            )}
        </div>
    );
}