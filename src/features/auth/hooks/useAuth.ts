import { useAuthStore } from "@/store/useAuthStore";

export const useAuth = () => {
  const store = useAuthStore();

  return {
    user: store.user,
    token: store.token,
    login: store.login,
    logout: store.logout,
    isAuthenticated: !!store.token,
  };
};