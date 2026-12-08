"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useRouter } from "next/navigation";
// import { useQuery, useQueryClient } from "@tanstack/react-query";
// import { getCurrentUser } from "@/util/http";
// import { api } from "@/util/app";
// import { AuthUser } from "@/types/auth-types";

export type AuthUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  profilePicture: string;
};

type AuthContextTypes = {
  userData: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: AuthUser) => void;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextTypes | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter();
  // const queryClient = useQueryClient();

  // const { data: userData = null, isLoading } = useQuery<AuthUser | null>({
  //   queryKey: ["currentUser"],
  //   queryFn: getCurrentUser,
  //   staleTime: 5 * 60 * 1000,
  //   retry: false,
  // });

  const login = (user: AuthUser) => {
    // queryClient.setQueryData(["currentUser"], user);
  };

  const logout = async () => {
    try {
      // await api.post("/auth/signout");
    } catch (error) {
      console.error("Sign-out request failed:", error);
    } finally {
      // queryClient.clear();
      router.replace("/");
      router.refresh();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        login,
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
