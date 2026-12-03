import { useEffect } from "react";
import type { ReactNode } from "react";
import "../../styles/ModalConfirmacao.css";

interface ModalConfirmacaoProps {
  icone: ReactNode;
  titulo: string;
  subtitulo?: string;
  texto: string;
  textoConfirmar: string;
  onConfirmar: () => void;
  onFechar: () => void;
}

function ModalConfirmacao({
  icone,
  titulo,
  subtitulo,
  texto,
  textoConfirmar,
  onConfirmar,
  onFechar,
}: ModalConfirmacaoProps) {
  // Fecha com Esc
  useEffect(() => {
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && onFechar();
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [onFechar]);

  return (
    <div className="confirmacao-fundo" onClick={onFechar}>
      <div
        className="confirmacao-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmacao-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="confirmacao-titulo" className="confirmacao-titulo">
          {icone}
          {titulo}
        </h2>

        {subtitulo && <p className="confirmacao-subtitulo">{subtitulo}</p>}
        <p className="confirmacao-texto">{texto}</p>

        <div className="confirmacao-botoes">
          <button type="button" className="confirmacao-cancelar" onClick={onFechar}>
            Cancelar
          </button>
          <button type="button" className="confirmacao-confirmar" onClick={onConfirmar}>
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalConfirmacao;