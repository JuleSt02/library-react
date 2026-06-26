import { Navigate, Outlet } from "react-router";
import { useAuth } from "./features/users/hooks/use-auth";

export const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated()) {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
};
