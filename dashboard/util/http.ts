import axios from "axios";
import { api } from "./app";

import {
  createAccountTypes,
  signInType,
  SignInResponse,
  forgotPasswordType,
  newPasswordRequestTypes,
} from "@/types/auth-types";

export const createAccountUri = async (credentials: createAccountTypes) => {
  const response = await api.post("/auth/create-account", credentials);
  return response.data;
};

export const verifyEmail = async (token: string) => {
  const response = await api.post("/auth/verify-email", { token });
  return response.data;
};

export const resendEmail = async (email: string) => {
  console.log("checking email at http", email);
  const response = await api.post("/auth/resend-email", { email });
  return response.data;
};

export const signInUri = async (
  credentials: signInType,
): Promise<SignInResponse> => {
  const response = await api.post<SignInResponse>("/auth/signin", credentials);
  return response.data;
};

export const getCurrentUser = async (): Promise<SignInResponse | null> => {
  try {
    const response = await api.get("/auth/get-current-user");
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return null;
    }
    throw error;
  }
};

export const forgotPasswordUri = async (data: forgotPasswordType) => {
  const response = await api.post("/auth/forgot-password", data);
  return response.data;
};

export const newPasswordUri = async (credentials: newPasswordRequestTypes) => {
  const response = await api.post("/auth/new-password", credentials);
  return response.data;
};

export const verifyTokenUri = async (token: string) => {
  const response = await api.post("/auth/verify-reset-token", token);
  return response.data;
};

// export const signOut = async () => {
//   const response = await api.get("/auth/signout");
//   return response.data.data;
// };

// export const forgotPassword = async (credentials: forgotPasswordType) => {
//   const response = await api.post("/auth/forgotPassword", credentials);
//   return response.data;
// };

// export const newPasswordUri = async (credentials: resetPasswordRequestType) => {
//   const response = await api.post("/auth/newPassword", credentials);
//   return response.data;
// };

// export const getAllUser = async (): Promise<userReturnType[]> => {
//   const response = await api.get("/admin/getAllUsers");
//   return response.data.data;
// };

// export const deleteUser = async (id: string) => {
//   const response = await api.delete(`/admin/deleteUser/${id}`);
//   return response.data;
// };

// export const getCurrentUser = async (): Promise<AuthUser | null> => {
//   try {
//     const response = await api.get<SignInResponse>("/auth/getCurrentUser");
//     return response.data.data;
//   } catch (error) {
//     if (axios.isAxiosError(error) && error.response?.status === 401) {
//       return null;
//     }
//     throw error;
//   }
// };
