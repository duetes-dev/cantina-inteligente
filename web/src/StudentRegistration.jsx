import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  ShoppingBag,
} from "lucide-react";

export function StudentRegistration({
  onSubmit,
  onBack,
  onLogin,
  busy,
  error,
}) {
  return (
    <section className="student-register">
      <div className="register-intro">
        <button className="register-back" type="button" onClick={onBack}>
          <ArrowLeft size={17} /> Voltar ao cardápio
        </button>
        <div className="register-intro-body">
          <span className="register-illustration">
            <ShoppingBag size={36} />
          </span>
          <h1>
            Mais tempo para
            <br />o seu intervalo.
          </h1>
          <p>
            Crie sua conta de estudante para escolher seu lanche e acompanhar o
            preparo.
          </p>
          <div className="register-benefits">
            <span>
              <Check size={16} /> Peça com antecedência
            </span>
            <span>
              <Clock3 size={16} /> Acompanhe seu pedido
            </span>
          </div>
        </div>
      </div>
      <div className="register-panel">
        <span className="section-kicker">Cadastro de estudante</span>
        <h2>Criar sua conta</h2>
        <p>Preencha seus dados para começar.</p>
        <form className="form-stack" onSubmit={onSubmit}>
          <label>
            Nome completo
            <input
              name="name"
              required
              minLength="2"
              maxLength="100"
              autoComplete="name"
              placeholder="Seu nome"
            />
          </label>
          <label>
            E-mail
            <input
              name="email"
              type="email"
              required
              maxLength="254"
              autoComplete="email"
              placeholder="voce@exemplo.com"
            />
          </label>
          <label>
            Senha
            <input
              name="password"
              type="password"
              required
              minLength="10"
              maxLength="72"
              autoComplete="new-password"
              placeholder="Pelo menos 10 caracteres"
            />
          </label>
          <label>
            Confirmar senha
            <input
              name="confirmPassword"
              type="password"
              required
              minLength="10"
              maxLength="72"
              autoComplete="new-password"
              placeholder="Digite a senha novamente"
            />
          </label>
          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}
          <button className="primary dark full" disabled={busy}>
            {busy ? "Criando conta..." : "Criar conta de estudante"}{" "}
            <ArrowRight size={18} />
          </button>
        </form>
        <p className="auth-switch">
          Já tem uma conta?{" "}
          <button type="button" onClick={onLogin}>
            Entrar
          </button>
        </p>
      </div>
    </section>
  );
}
