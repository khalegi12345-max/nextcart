import { useAuthStore } from "../../store/useAuthStore";

export const useAuth = () => {
  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const logout = useAuthStore((state) => state.logout);
  const updateProfile = useAuthStore((state) => state.updateProfile);

  return {
    user,
    login,
    register,
    logout,
    updateProfile,
  };
};