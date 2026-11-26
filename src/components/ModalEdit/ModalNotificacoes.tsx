import { useState } from "react";
import { Bell, Mail, CalendarClock } from "lucide-react";

import Modal from "./Modal";

const CHAVE = "configNotificacoes";

interface Preferencias {
  email: boolean;
  sistema: boolean;
  evento: boolean;
}

const padrao: Preferencias = { email: true, sistema: false, evento: true };

function carregar(): Preferencias {
  try {
    const salvo = localStorage.getItem(CHAVE);
    return salvo ? { ...padrao, ...JSON.parse(salvo) } : padrao;
  } catch {
    return padrao;
  }
}

const opcoes = [
  {
    chave: "email",
    Icone: Mail,
    titulo: "E-mail",
    descricao: "Receba atualizações importantes por e-mail"
  },
  {
    chave: "sistema",
    Icone: Bell,
    titulo: "Notificações no sistema",
    descricao: "Receba alertas dentro do SisEve"
  },
  {
    chave: "evento",
    Icone: CalendarClock,
    titulo: "Alterações no evento",
    descricao: "Seja avisado quando um evento em que você está inscrito mudar"
  }
] as const;

interface Props {
  onFechar: () => void;
}

export default function ModalNotificacoes({ onFechar }: Props) {
  // Rascunho: só vai para o localStorage quando clicar em "Salvar alterações"
  const [prefs, setPrefs] = useState<Preferencias>(carregar);

  function alternar(chave: keyof Preferencias) {
    setPrefs((atual) => ({ ...atual, [chave]: !atual[chave] }));
  }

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
      titulo="Configurações de Notificações"
      descricao="Escolha como deseja receber as notificações do sistema."
      icone={<Bell />}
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
      <ul className="modal-lista">
        {opcoes.map(({ chave, Icone, titulo, descricao }) => (
          <li className="modal-opcao" key={chave}>
            <Icone className="modal-opcao-icone" />

            <div className="modal-opcao-texto">
              <strong>{titulo}</strong>
              <span>{descricao}</span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={prefs[chave]}
              aria-label={titulo}
              className={prefs[chave] ? "switch ligado" : "switch"}
              onClick={() => alternar(chave)}
            >
              <span className="switch-bolinha" />
            </button>
          </li>
        ))}
      </ul>
    </Modal>
  );
}