import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { routePaths } from "@/routes/routePaths";

export function AppLayout() {
  const { isAuthenticated, isCreator, user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar app-shell__card">
        <div className="brand">
          <span className="brand__name">SpotRent</span>
        </div>

        <nav className="nav" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav__link ${isActive ? "is-active" : ""}`
            }
          >
            Descobrir
          </NavLink>
          {isCreator ? (
            <NavLink
              to={routePaths.managePlace}
              className={({ isActive }) =>
                `nav__link ${isActive ? "is-active" : ""}`
              }
            >
              Gerencie seu local
            </NavLink>
          ) : (
            <NavLink
              to={routePaths.favorites}
              className={({ isActive }) =>
                `nav__link ${isActive ? "is-active" : ""}`
              }
            >
              Favoritos
            </NavLink>
          )}
          {isAuthenticated ? (
            <button className="nav__button" onClick={logout} type="button">
              Sair{user ? ` · ${user.name}` : ""}
            </button>
          ) : (
            <NavLink
              to={routePaths.login}
              className={({ isActive }) =>
                `nav__link ${isActive ? "is-active" : ""}`
              }
            >
              Entrar
            </NavLink>
          )}
        </nav>
      </header>

      <main className="app-shell__main">
        <Outlet />
      </main>
    </div>
  );
}
