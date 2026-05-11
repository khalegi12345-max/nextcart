import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/services/useAuthStore";

interface Props {
  children: JSX.Element;
}

export const ProtectedRoute = ({ children }: Props) => {
  const { user, isLoading } = useAuthStore();
  const location = useLocation();

  if (isLoading) return <div>در حال بارگذاری...</div>; // Spinner
  
  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return children;
};