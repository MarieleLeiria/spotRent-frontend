import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { routePaths } from "@/routes/routePaths";

export function PrivateRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <div className="empty-state">Carregando sessão...</div>;
  }

  if (!isAuthenticated) {
    return (
      <Navigate to={routePaths.login} replace state={{ from: location }} />
    );
  }

  return <Outlet />;
}
