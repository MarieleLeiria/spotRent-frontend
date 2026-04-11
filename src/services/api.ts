import type { AuthSession } from "@/features/auth/types/auth.types";
import { readStoredValue, storageKeys } from "@/utils/storage";

const defaultApiUrl = "http://localhost:3000";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? defaultApiUrl;

function getAuthToken() {
  const storedSession = readStoredValue<AuthSession>(storageKeys.authSession);

  return storedSession?.token ?? null;
}

async function parseResponse<T>(response: Response): Promise<T> {
  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return (await response.json()) as T;
  }

  return (await response.text()) as T;
}

async function getErrorMessage(response: Response) {
  try {
    const payload = await response.clone().json();

    if (typeof payload === "string") {
      return payload;
    }

    if (payload && typeof payload === "object" && "message" in payload) {
      return String(
        (payload as { message?: unknown }).message ??
          "Erro ao executar requisição",
      );
    }
  } catch {
    return response.statusText || "Erro ao executar requisição";
  }

  return response.statusText || "Erro ao executar requisição";
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
) {
  const headers = new Headers(options.headers);

  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  const token = getAuthToken();

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return parseResponse<T>(response);
}
