import { useAppStore } from "../store/useAppStore";

export function useAuth() {
  const currentUser = useAppStore((s) => s.currentUser);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const login = useAppStore((s) => s.login);
  const signup = useAppStore((s) => s.signup);
  const logout = useAppStore((s) => s.logout);

  return { user: currentUser, isAuthenticated, login, signup, logout };
}
