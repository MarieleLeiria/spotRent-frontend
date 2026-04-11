import { Link } from "react-router-dom";
import { routePaths } from "@/routes/routePaths";

export function NotFoundPage() {
  return (
    <section className="page">
      <div className="app-shell__card page__panel empty-state">
        <p className="eyebrow">404</p>
        <h1 className="page__title">Página não encontrada</h1>
        <p className="page__description">
          A rota solicitada não existe ou foi movida.
        </p>
        <div
          className="page__actions"
          style={{ justifyContent: "center", marginTop: "1rem" }}
        >
          <Link className="primary-button" to={routePaths.home}>
            Voltar para o início
          </Link>
        </div>
      </div>
    </section>
  );
}
