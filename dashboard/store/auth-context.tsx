"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCurrentUser } from "@/util/http";
import { api } from "@/util/app";
import { SignInResponse } from "@/types/auth-types";

type AuthContextTypes = {
  userData: SignInResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signin: (user: SignInResponse) => void;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextTypes | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: userData = null, isLoading } = useQuery<SignInResponse | null>({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  const signin = (user: SignInResponse) => {
    queryClient.setQueryData(["currentUser"], user.data);
  };

  const logout = async () => {
    try {
      await api.post("/auth/signout");
    } catch (error) {
      console.error("Sign-out request failed:", error);
    } finally {
      queryClient.clear();
      router.replace("/");
      router.refresh();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        userData,
        isAuthenticated: !!userData,
        isLoading,
        signin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
