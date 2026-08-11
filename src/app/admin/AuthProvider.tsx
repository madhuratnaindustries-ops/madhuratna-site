"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "@/lib/firebase/auth";

type AuthState = {
  user: User | null;
  loading: boolean;
  /** True if Firebase couldn't initialize — e.g. .env.local isn't filled in yet. */
  configError: boolean;
};

const AuthContext = createContext<AuthState>({
  user: null,
  loading: true,
  configError: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    configError: false,
  });

  useEffect(() => {
    if (!auth) {
      // Deferred so the effect body itself never calls setState synchronously.
      queueMicrotask(() =>
        setState({ user: null, loading: false, configError: true }),
      );
      return;
    }
    return onAuthStateChanged(auth, (user) =>
      setState({ user, loading: false, configError: false }),
    );
  }, []);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
