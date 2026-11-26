import { useState } from "react";
import type { ReactNode } from "react";
import {
  ChevronDown,
  CircleQuestionMark,
  MessageCircle,
  TriangleAlert
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import Modal from "./Modal";

type Secao = "contato" | "problema";

interface Aviso {
  secao: Secao;
  tipo: "erro" | "sucesso";
  texto: string;
}

const emailValido = (valor: string) => /^\S+@\S+\.\S+$/.test(valor.trim());

// Uma seção que abre e fecha (Falar Conosco / Reportar Problema)
interface ItemProps {
  Icone: LucideIcon;
  titulo: string;
  subtitulo: string;
  aberta: boolean;
  aoAlternar: () => void;
  children: ReactNode;
}

function Item({ Icone, titulo, subtitulo, aberta, aoAlternar, children }: ItemProps) {
  return (
    <div className={aberta ? "ajuda-item aberto" : "ajuda-item"}>
      <button
        type="button"
        className="ajuda-cabecalho"
        onClick={aoAlternar}
        aria-expanded={aberta}
      >
        <Icone />
        <div className="ajuda-texto">
          <strong>{titulo}</strong>
          <span>{subtitulo}</span>
        </div>
        <ChevronDown className="ajuda-seta" />
      </button>

      {/* Sempre no DOM para a abertura ser animada; escondido quando fechado */}
      <div className="ajuda-corpo">
        <div className="ajuda-corpo-recorte">
          <div className="ajuda-corpo-conteudo">{children}</div>
        </div>
      </div>
    </div>
  );
}

interface Props {
  onFechar: () => void;
}

export default function ModalAjuda({ onFechar }: Props) {
  // Só uma seção aberta por vez
  const [aberta, setAberta] = useState<Secao | null>(null);
  const [aviso, setAviso] = useState<Aviso | null>(null);

  // Falar Conosco
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  // Reportar Problema
  const [tituloProblema, setTituloProblema] = useState("");
  const [descricaoProblema, setDescricaoProblema] = useState("");

  function alternar(secao: Secao) {
    setAberta((atual) => (atual === secao ? null : secao));
    setAviso(null);
  }

  function enviarContato(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!emailValido(email)) {
      setAviso({ secao: "contato", tipo: "erro", texto: "Informe um e-mail válido." });
      return;
    }
    if (!mensagem.trim()) {
      setAviso({ secao: "contato", tipo: "erro", texto: "Escreva sua mensagem." });
      return;
    }

    // TODO: enviar { email, mensagem } para o back-end
    setEmail("");
    setMensagem("");
    setAviso({
      secao: "contato",
      tipo: "sucesso",
      texto: "Mensagem enviada! Responderemos em breve."
    });
  }

  function enviarProblema(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!tituloProblema.trim() || !descricaoProblema.trim()) {
      setAviso({
        secao: "problema",
        tipo: "erro",
        texto: "Preencha o título e a descrição do problema."
      });
      return;
    }

    // TODO: enviar { tituloProblema, descricaoProblema } para o back-end
    setTituloProblema("");
    setDescricaoProblema("");
    setAviso({
      secao: "problema",
      tipo: "sucesso",
      texto: "Problema reportado. Obrigado por avisar!"
    });
  }

  const avisoDe = (secao: Secao) =>
    aviso?.secao === secao && (
      <p
        className={aviso.tipo === "erro" ? "modal-erro" : "modal-sucesso"}
        role={aviso.tipo === "erro" ? "alert" : "status"}
      >
        {aviso.texto}
      </p>
    );

  return (
    <Modal
      titulo="Ajuda e Suporte"
      descricao="Fale com a nossa equipe ou informe um problema."
      icone={<CircleQuestionMark />}
      onFechar={onFechar}
      rodape={
        <button type="button" className="botao-cancelar" onClick={onFechar}>
          Fechar
        </button>
      }
    >
      <div className="ajuda-lista">
        <Item
          Icone={MessageCircle}
          titulo="Falar Conosco"
          subtitulo="Envie uma mensagem para a nossa equipe"
          aberta={aberta === "contato"}
          aoAlternar={() => alternar("contato")}
        >
          <form className="modal-form" onSubmit={enviarContato}>
            <div className="modal-campo">
              <label htmlFor="contato-email">Seu e-mail para contato</label>
              <input
                id="contato-email"
                type="email"
                placeholder="exemplo@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="modal-campo">
              <label htmlFor="contato-mensagem">Mensagem</label>
              <textarea
                id="contato-mensagem"
                rows={3}
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
              />
            </div>

            {avisoDe("contato")}

            <button type="submit" className="botao-salvar ajuda-enviar">
              Enviar mensagem
            </button>
          </form>
        </Item>

        <Item
          Icone={TriangleAlert}
          titulo="Reportar Problema"
          subtitulo="Conte o que não está funcionando"
          aberta={aberta === "problema"}
          aoAlternar={() => alternar("problema")}
        >
          <form className="modal-form" onSubmit={enviarProblema}>
            <div className="modal-campo">
              <label htmlFor="problema-titulo">Título do problema</label>
              <input
                id="problema-titulo"
                type="text"
                value={tituloProblema}
                onChange={(e) => setTituloProblema(e.target.value)}
              />
            </div>

            <div className="modal-campo">
              <label htmlFor="problema-descricao">Descrição do problema</label>
              <textarea
                id="problema-descricao"
                rows={3}
                value={descricaoProblema}
                onChange={(e) => setDescricaoProblema(e.target.value)}
              />
            </div>

            {avisoDe("problema")}

            <button type="submit" className="botao-salvar ajuda-enviar">
              Enviar
            </button>
          </form>
        </Item>
      </div>
    </Modal>
  );
}