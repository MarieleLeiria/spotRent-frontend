export type UserRole = "viewer" | "creator";

export type AuthCredentials = {
  email: string;
  password: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type AuthSession = {
  token: string;
  user: User;
};

export type AuthContextValue = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isCreator: boolean;
  isLoading: boolean;
  login: (credentials: AuthCredentials) => Promise<void>;
  logout: () => void;
  setSession: (session: AuthSession | null) => void;
};
