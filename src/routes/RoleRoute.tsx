import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { routePaths } from "@/routes/routePaths";
import type { UserRole } from "@/features/auth/types/auth.types";

type RoleRouteProps = {
  allowedRoles: UserRole[];
};

export function RoleRoute({ allowedRoles }: RoleRouteProps) {
  const { isAuthenticated, isCreator, isLoading, user } = useAuth();

  if (isLoading) {
    return <div className="empty-state">Carregando permissões...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to={routePaths.login} replace />;
  }

  const hasPermission = user ? allowedRoles.includes(user.role) : isCreator;

  if (!hasPermission) {
    return <Navigate to={routePaths.home} replace />;
  }

  return <Outlet />;
}
