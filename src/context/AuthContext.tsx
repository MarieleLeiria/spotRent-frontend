import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { authService } from "@/features/auth/services/auth.service";
import type {
  AuthContextValue,
  AuthCredentials,
  AuthSession,
} from "@/features/auth/types/auth.types";
import {
  storageKeys,
  readStoredValue,
  removeStoredValue,
  writeStoredValue,
} from "@/utils/storage";

export const AuthContext = createContext<AuthContextValue | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedSession = readStoredValue<AuthSession>(storageKeys.authSession);

    if (storedSession) {
      setSession(storedSession);
    }

    setIsLoading(false);
  }, []);

  const persistSession = (nextSession: AuthSession | null) => {
    setSession(nextSession);

    if (nextSession) {
      writeStoredValue(storageKeys.authSession, nextSession);
      return;
    }

    removeStoredValue(storageKeys.authSession);
  };

  const login = async (credentials: AuthCredentials) => {
    const nextSession = await authService.login(credentials);
    persistSession(nextSession);
  };

  const logout = () => {
    persistSession(null);
  };

  const value: AuthContextValue = {
    user: session?.user ?? null,
    token: session?.token ?? null,
    isAuthenticated: Boolean(session),
    isCreator: session?.user.role === "creator",
    isLoading,
    login,
    logout,
    setSession: (nextSession: AuthSession | null) =>
      persistSession(nextSession),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
