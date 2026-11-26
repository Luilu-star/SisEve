import { useState } from "react";
import { Clock, Globe, Languages } from "lucide-react";

import Modal from "./Modal";

const CHAVE = "configIdioma";

const idiomas = [
  { valor: "pt-BR", rotulo: "Português (Brasil)" },
  { valor: "en", rotulo: "English" },
  { valor: "es", rotulo: "Español" }
];

const fusos = [
  { valor: "America/Sao_Paulo", rotulo: "Brasília (UTC−03:00)" },
  { valor: "America/Fortaleza", rotulo: "Fortaleza (UTC−03:00)" },
  { valor: "America/Manaus", rotulo: "Manaus (UTC−04:00)" },
  { valor: "America/Rio_Branco", rotulo: "Rio Branco (UTC−05:00)" },
  { valor: "America/Noronha", rotulo: "Fernando de Noronha (UTC−02:00)" }
];

interface Preferencias {
  idioma: string;
  fuso: string;
}

const padrao: Preferencias = { idioma: "pt-BR", fuso: "America/Sao_Paulo" };

function carregar(): Preferencias {
  try {
    const salvo = localStorage.getItem(CHAVE);
    return salvo ? { ...padrao, ...JSON.parse(salvo) } : padrao;
  } catch {
    return padrao;
  }
}

interface Props {
  onFechar: () => void;
}

export default function ModalIdioma({ onFechar }: Props) {
  // Rascunho: só vai para o localStorage ao clicar em "Salvar alterações"
  const [prefs, setPrefs] = useState<Preferencias>(carregar);

  function salvar() {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(prefs));
    } catch {
      // se o armazenamento falhar, apenas fecha
    }
    onFechar();
  }

  return (
    <Modal
      titulo="Idioma e Fuso horário"
      descricao="Defina o idioma e o fuso horário do sistema."
      icone={<Globe />}
      onFechar={onFechar}
      rodape={
        <>
          <button type="button" className="botao-cancelar" onClick={onFechar}>
            Cancelar
          </button>
          <button type="button" className="botao-salvar" onClick={salvar}>
            Salvar alterações
          </button>
        </>
      }
    >
      <div className="modal-form">
        {/* ===== IDIOMA ===== */}
        <div className="opcao-cartao">
          <div className="opcao-cartao-topo">
            <Languages />
            <div className="opcao-cartao-texto">
              <label htmlFor="idioma">Idioma</label>
              <span>Escolha o idioma do sistema</span>
            </div>
          </div>

          <select
            id="idioma"
            value={prefs.idioma}
            onChange={(e) => setPrefs({ ...prefs, idioma: e.target.value })}
          >
            {idiomas.map((i) => (
              <option key={i.valor} value={i.valor}>
                {i.rotulo}
              </option>
            ))}
          </select>
        </div>

        {/* ===== FUSO HORÁRIO ===== */}
        <div className="opcao-cartao">
          <div className="opcao-cartao-topo">
            <Clock />
            <div className="opcao-cartao-texto">
              <label htmlFor="fuso">Fuso horário</label>
              <span>Usado nas datas e horários dos eventos</span>
            </div>
          </div>

          <select
            id="fuso"
            value={prefs.fuso}
            onChange={(e) => setPrefs({ ...prefs, fuso: e.target.value })}
          >
            {fusos.map((f) => (
              <option key={f.valor} value={f.valor}>
                {f.rotulo}
              </option>
            ))}
          </select>
        </div>
      </div>
    </Modal>
  );
}