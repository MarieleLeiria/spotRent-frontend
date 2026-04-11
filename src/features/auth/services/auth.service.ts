import { apiRequest } from "@/services/api";
import type {
  AuthCredentials,
  AuthSession,
} from "@/features/auth/types/auth.types";

export const authService = {
  login(credentials: AuthCredentials) {
    return apiRequest<AuthSession>("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },

  getSession() {
    return apiRequest<AuthSession>("/auth/me");
  },
};
