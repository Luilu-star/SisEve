import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

// Home.css tem o fundo, o cartão, o título, o botão verde e os estilos desta tela
import "../styles/Home.css";

const TAMANHO_MINIMO = 8;

function RedefinirSenha() {
  const navigate = useNavigate();

  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (novaSenha.length < TAMANHO_MINIMO) {
      setErro(`A senha deve ter pelo menos ${TAMANHO_MINIMO} caracteres.`);
      return;
    }

    if (novaSenha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    setErro("");

    // TODO: enviar a nova senha para a API.
    // O código digitado na tela anterior chega em useLocation().state?.codigo

    navigate("/"); // volta para o login
  };

  return (
    <div className="recuperacao-senha-page">
      <div className="recuperacao-senha-card redefinir-senha">

        <h1 className="recuperacao-senha-titulo">Redefinir senha</h1>

        <p className="redefinir-subtitulo">
          Crie uma nova senha para acessar sua conta.
        </p>

        <form className="redefinir-form" onSubmit={handleSubmit}>

          <label className="redefinir-campo">
            Nova senha
            <input
              type="password"
              placeholder="Digite sua nova senha"
              autoComplete="new-password"
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              aria-invalid={!!erro}
              required
            />
            <span className="redefinir-ajuda">
              Use pelo menos {TAMANHO_MINIMO} caracteres.
            </span>
          </label>

          <label className="redefinir-campo">
            Confirmar nova senha
            <input
              type="password"
              placeholder="Digite a nova senha novamente"
              autoComplete="new-password"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              aria-invalid={!!erro}
              required
            />
          </label>

          <p className="redefinir-erro" role="alert">
            {erro}
          </p>

          <button type="submit" className="recuperacao-senha-button">
            Redefinir senha
          </button>

          <Link to="/" className="redefinir-voltar">
            Voltar para o login
          </Link>

        </form>

      </div>
    </div>
  );
}

export default RedefinirSenha;