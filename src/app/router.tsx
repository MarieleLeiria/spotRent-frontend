import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { PrivateRoute } from "@/routes/PrivateRoute";
import { RoleRoute } from "@/routes/RoleRoute";
import { routePaths } from "@/routes/routePaths";
import { CreatePlacePage } from "@/pages/CreatePlacePage";
import { EditPlacePage } from "@/pages/EditPlacePage";
import { FavoritesPage } from "@/pages/FavoritesPage";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PlaceDetailsPage } from "@/pages/PlaceDetailsPage";
import { ManagePlacePage } from "@/pages/ManagePlacePage";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path={routePaths.favorites} element={<PrivateRoute />}>
          <Route index element={<FavoritesPage />} />
        </Route>
        <Route element={<PrivateRoute />}>
          <Route element={<RoleRoute allowedRoles={["creator"]} />}>
            <Route
              path={routePaths.managePlace}
              element={<ManagePlacePage />}
            />
            <Route
              path={routePaths.createPlace}
              element={<CreatePlacePage />}
            />
            <Route path={routePaths.editPlace} element={<EditPlacePage />} />
          </Route>
        </Route>
        <Route path={routePaths.placeDetails} element={<PlaceDetailsPage />} />
      </Route>

      <Route path={routePaths.login} element={<LoginPage />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
