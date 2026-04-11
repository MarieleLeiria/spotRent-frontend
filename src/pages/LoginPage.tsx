import { LoginForm } from "@/features/auth/components/LoginForm";

export function LoginPage() {
  return (
    <section className="page">
      <div className="app-shell__card page__panel layout-grid">
        <div>
          <p className="eyebrow">Autenticação</p>
          <h1 className="page__title">Entre na plataforma</h1>
          <p className="page__description">
            Estruture aqui o fluxo de login com a API já existente no backend. O
            contexto global está pronto para armazenar sessão e role do usuário.
          </p>
        </div>

        <div className="panel-stack">
          <div>
            <h2 className="section-title">Credenciais</h2>
            <LoginForm />
          </div>
        </div>
      </div>
    </section>
  );
}
