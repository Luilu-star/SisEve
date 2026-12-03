import { useEffect, useRef, useState } from "react";
import {Menu, Bell, UserRound, House, CalendarClock, CircleCheckBig, FileText, Settings, LogOut} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import "../../styles/Global.css";
import IFCE from "../../assets/IFCE.webp";
// Ajuste o caminho conforme a pasta onde você salvou o componente
import Notificacao from "../Notificacao";
import type { Notification } from "../Notificacao";

// Rotas do menu lateral
const itensMenu = [
  { rotulo: "Início", Icone: House, rota: "/principal" },
  { rotulo: "Minhas Inscrições", Icone: CircleCheckBig, rota: "/Inscricoes" },
  { rotulo: "Listas de espera", Icone: CalendarClock, rota: "/Espera" },
  { rotulo: "Meus Certificados", Icone: FileText, rota: "/Certificados" }
];

// Dados de exemplo: troque pela chamada à sua API quando tiver
const notificacoesIniciais: Notification[] = [
  {
    id: 1,
    title: "Inscrição efetivada",
    content: "Vagas foram abertas no evento 'Hackaton IDEA' e sua inscrição foi efetivada.",
    event: "Hackathon IDEA",
    time: "10:00",
    read: false,
  },
  {
    id: 2,
    title: "Inscrição efetivada",
    content: "Vagas foram abertas no evento 'Hackaton IDEA' e sua inscrição foi efetivada.",
    event: "Hackathon IDEA",
    time: "09:30",
    read: false,
  },
];

function Header() {
  // Foto salva em EditPerfil
  const fotoPerfil = localStorage.getItem("fotoPerfil");

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuAberto, setMenuAberto] = useState(false);

  // Notificações
  const [notificacoesAbertas, setNotificacoesAbertas] = useState(false);
  const [notificacoes, setNotificacoes] = useState<Notification[]>(notificacoesIniciais);
  const sinoRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuAberto) return;
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setMenuAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [menuAberto]);

  const irPara = (rota: string) => {
    setMenuAberto(false);
    setNotificacoesAbertas(false);
    navigate(rota);
  };

  // Marca a notificação como lida ao clicar nela
  const aoClicarNotificacao = (notificacao: Notification) => {
    setNotificacoes((lista) =>
      lista.map((n) => (n.id === notificacao.id ? { ...n, read: true } : n))
    );
    // se quiser levar para outra tela: setNotificacoesAbertas(false); navigate("/Inscricoes");
  };

  return (
    <>
      {/* MENU LATERAL */}
      <div
        className={menuAberto ? "menu-fundo aberto" : "menu-fundo"}
        onClick={() => setMenuAberto(false)}
      />

      <aside className={menuAberto ? "menu-lateral aberto" : "menu-lateral"}>
        <div className="menu-topo">
          <button className="botao-menu" onClick={() => setMenuAberto(false)} aria-label="Fechar menu">
            <Menu />
          </button>
          <span className="Sis">Sis<span className="Eve">Eve</span></span>
        </div>

        <nav>
          {itensMenu.map(({ rotulo, rota, Icone }) => (
            <button
              key={rota}
              className={pathname === rota ? "menu-item ativo" : "menu-item"}
              onClick={() => irPara(rota)}
            >
              <Icone />
              <span>{rotulo}</span>
            </button>
          ))}

          <hr />

          <button className="menu-item pequeno" onClick={() => irPara("/EditPerfil")}>
            <Settings />
            <span>Configurações</span>
          </button>
        </nav>

        <button className="menu-item pequeno sair" onClick={() => irPara("/")}>
          <LogOut />
          <span>Sair</span>
        </button>
      </aside>

      {/* HEADER */}
      <header className="header">
        <div className="header-grupo">
          <button className="botao-menu" onClick={() => setMenuAberto(true)} aria-label="Abrir menu">
            <Menu />
          </button>
          <div className="logo">
            <img src={IFCE} alt="Instituto Federal Ceará" />
          </div>
        </div>

        <div className="header-grupo">
          {/* Sino + popup */}
          <div className="notificacoes-wrapper" style={{ position: "relative", display: "flex" }}>
            <button
              ref={sinoRef}
              className="icone-header"
              aria-label="Notificações"
              aria-expanded={notificacoesAbertas}
              onClick={() => setNotificacoesAbertas((aberto) => !aberto)}
            >
              <Bell />
            </button>

            <Notificacao
              open={notificacoesAbertas}
              notifications={notificacoes}
              onClose={() => setNotificacoesAbertas(false)}
              onItemClick={aoClicarNotificacao}
              anchorRef={sinoRef}
            />
          </div>

          <button
            className="perfil"
            onClick={() => {
              setNotificacoesAbertas(false);
              navigate("/perfil");
            }}
            aria-label="Perfil"
          >
            {fotoPerfil ? (
              <img className="icone-usuario" src={fotoPerfil} alt="Foto de perfil" />
            ) : (
              <UserRound />
            )}
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;