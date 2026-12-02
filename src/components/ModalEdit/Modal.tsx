import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

import "../../styles/Usuario/Modal.css";

interface ModalProps {
  titulo: string;
  descricao?: string;
  icone?: ReactNode;
  rodape?: ReactNode; // área dos botões (Cancelar / Salvar)
  className?: string; // classe extra, ex.: "modal-grande" (tamanho fixo)
  onFechar: () => void;
  children: ReactNode; // conteúdo que muda em cada popup
}

export default function Modal({
  titulo,
  descricao,
  icone,
  rodape,
  className,
  onFechar,
  children
}: ModalProps) {
  // Fecha com ESC e trava a rolagem da página enquanto o popup está aberto
  useEffect(() => {
    const aoApertar = (e: KeyboardEvent) => {
      if (e.key === "Escape") onFechar();
    };
    window.addEventListener("keydown", aoApertar);

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", aoApertar);
      document.body.style.overflow = overflowAnterior;
    };
  }, [onFechar]);

  return (
    <div
      className="modal-fundo"
      // clicar fora do popup fecha
      onClick={(e) => {
        if (e.target === e.currentTarget) onFechar();
      }}
    >
      <div
        className={className ? `modal ${className}` : "modal"}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
      >
        <header className="modal-cabecalho">
          <h2 id="modal-titulo">
            {icone}
            {titulo}
          </h2>
          {descricao && <p>{descricao}</p>}

          <button
            type="button"
            className="modal-fechar"
            onClick={onFechar}
            aria-label="Fechar"
          >
            <X />
          </button>
        </header>

        <div className="modal-corpo">{children}</div>

        {rodape && <footer className="modal-rodape">{rodape}</footer>}
      </div>
    </div>
  );
}