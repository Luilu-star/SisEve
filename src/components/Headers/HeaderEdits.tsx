import { useEffect, useState } from "react";
import {Menu, UserRound, Bell, Globe, ShieldCheck, CircleQuestionMark, ChevronLeft} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import "../../styles/Global.css";

// Abas do menu lateral. "perfil" é a tela em si; as outras abrem um popup.
export type Aba = "perfil" | "notificacoes" | "seguranca" | "idioma" | "ajuda";

const itensMenu: { aba: Aba; rotulo: string; Icone: LucideIcon }[] = [
  { aba: "perfil", rotulo: "Perfil", Icone: UserRound },
  { aba: "notificacoes", rotulo: "Notificações", Icone: Bell },
  { aba: "seguranca", rotulo: "Segurança", Icone: ShieldCheck },
  { aba: "idioma", rotulo: "Idioma e Região", Icone: Globe },
  { aba: "ajuda", rotulo: "Ajuda e Suporte", Icone: CircleQuestionMark }
];

// Props opcionais: a tela que controla as abas (EditPerfil) passa as duas.
// Se alguma outra tela usar <HeaderConfig /> sem props, o menu continua funcionando
// e só leva para a tela de edição do perfil.
interface HeaderConfigProps {
  abaAtiva?: Aba;
  aoSelecionarAba?: (aba: Aba) => void;
}

function HeaderEdits({ abaAtiva, aoSelecionarAba }: HeaderConfigProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // O menu já começa aberto ao entrar na tela
  const [menuAberto, setMenuAberto] = useState(true);

  // O fundo escuro só aparece quando o usuário abre o menu manualmente,
  // para o menu aberto na entrada não bloquear o formulário
  const [fundoAtivo, setFundoAtivo] = useState(false);

  useEffect(() => {
    if (!menuAberto) return;
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setMenuAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [menuAberto]);

  const abrirMenu = () => {
    setFundoAtivo(true);
    setMenuAberto(true);
  };

  const irPara = (rota: string) => {
    setMenuAberto(false);
    navigate(rota);
  };

  const selecionarAba = (aba: Aba) => {
    setMenuAberto(false);

    if (aoSelecionarAba) {
      aoSelecionarAba(aba); // a tela decide o que mostrar (popup ou perfil)
    } else {
      navigate("/EditPerfil");
    }
  };

  // Destaca a aba ativa: pelo estado da tela ou, sem ele, pela rota
  const estaAtiva = (aba: Aba) =>
    abaAtiva !== undefined ? aba === abaAtiva : aba === "perfil" && pathname === "/EditPerfil";

  return (
    <>
      {/* MENU LATERAL */}
      <div
        className={menuAberto && fundoAtivo ? "menu-fundo aberto" : "menu-fundo"}
        onClick={() => setMenuAberto(false)}
      />

      <aside className={menuAberto ? "menu-lateral aberto" : "menu-lateral"}>
        <div className="menu-topo">
          <button className="botao-menu" onClick={() => setMenuAberto(false)} aria-label="Fechar menu">
            <Menu />
          </button>
        </div>

        <nav>
          {itensMenu.map(({ aba, rotulo, Icone }) => (
            <button
              key={aba}
              className={estaAtiva(aba) ? "menu-item ativo" : "menu-item"}
              onClick={() => selecionarAba(aba)}
            >
              <Icone />
              <span>{rotulo}</span>
            </button>
          ))}

          <hr />

        </nav>

        <button className="menu-item pequeno inicio" onClick={() => irPara("/principal")}>
          <ChevronLeft />
          <span>Início</span>
        </button>
      </aside>

      {/* HEADER */}
      <header className="header-edit">
        <div className="header-grupo">
          <button className="botao-menu" onClick={abrirMenu} aria-label="Abrir menu">
            <Menu />
          </button>
        </div>
        <div className="edit-topo">
          <h1>Perfil</h1>
          <p className="subtitulo">
            Atualize seus dados pessoais, foto de perfil e informações de contato.
          </p>
        </div>
      </header>
    </>
  );
}

export default HeaderEdits;