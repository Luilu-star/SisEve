import { useEffect, useRef, useState } from "react";
import {Menu, Search, Bell, UserRound, House, CalendarClock, CircleCheckBig, CirclePlus, LogOut, Calendar} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { useBusca } from "../BuscaContext";
import "../../styles/Global.css";
import IFCE from "../../assets/IFCE.webp";
// Ajuste o caminho conforme a pasta onde você salvou o componente
import Notificacao from "../Notificacao";
import type { Notification } from "../Notificacao";

// Rotas do menu lateral
const itensMenu = [
  { rotulo: "Início", Icone: House, rota: "/PrincipalOrg" },
  { rotulo: "Minhas Inscrições", Icone: CircleCheckBig, rota: "/InscricoesOrg" },
  { rotulo: "Listas de espera", Icone: CalendarClock, rota: "/EsperaOrg" },
];

// Tela de resultados da pesquisa (confira se é o mesmo caminho do seu arquivo de rotas)
const ROTA_PESQUISA = "/PesquisaOrg";
const ROTA_PRINCIPAL = "/PrincipalOrg";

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

// Props opcionais: só uma tela que queira controlar a pesquisa por conta própria
// (como a VerTodos) precisa passá-las. Nesse caso o campo funciona como antes,
// sem navegar para outra tela. As demais usam <Header /> normalmente.
interface HeaderProps {
  busca?: string;
  onBuscaChange?: (valor: string) => void;
}

function Header({ busca: buscaLocal, onBuscaChange }: HeaderProps) {
  // Foto salva em EditPerfil (null se ainda não existir)
  const fotoPerfil = localStorage.getItem("fotoPerfil");

  // Texto da pesquisa compartilhado entre as telas (modo global)
  const { busca: buscaGlobal, setBusca } = useBusca();

  // Se a tela passou onBuscaChange, ela controla o campo (modo local)
  const modoLocal = onBuscaChange !== undefined;
  const busca = modoLocal ? buscaLocal ?? "" : buscaGlobal;

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuAberto, setMenuAberto] = useState(false);
  const campoRef = useRef<HTMLInputElement>(null);

  // Notificações
  const [notificacoesAbertas, setNotificacoesAbertas] = useState(false);
  const [notificacoes, setNotificacoes] = useState<Notification[]>(notificacoesIniciais);
  const sinoRef = useRef<HTMLButtonElement>(null);

  const naPesquisa = pathname.toLowerCase() === ROTA_PESQUISA.toLowerCase();

  // Ao ir para a tela de pesquisa o Header é recriado: devolve o foco ao campo,
  // com o cursor no fim do texto, para a pessoa continuar digitando
  useEffect(() => {
    const campo = campoRef.current;
    if (!modoLocal && naPesquisa && busca && campo) {
      campo.focus();
      campo.setSelectionRange(campo.value.length, campo.value.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!menuAberto) return;
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setMenuAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [menuAberto]);

  const irPara = (rota: string) => {
    setMenuAberto(false);
    setNotificacoesAbertas(false);
    setBusca(""); // limpa a pesquisa ao navegar pelo menu
    navigate(rota);
  };

  // Marca a notificação como lida ao clicar nela
  const aoClicarNotificacao = (notificacao: Notification) => {
    setNotificacoes((lista) =>
      lista.map((n) => (n.id === notificacao.id ? { ...n, read: true } : n))
    );
    // se quiser levar para outra tela: setNotificacoesAbertas(false); navigate("/InscricoesOrg");
  };

  const aoDigitar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valor = e.target.value;

    // Modo local: só repassa o texto para a tela, sem navegar
    if (onBuscaChange) {
      onBuscaChange(valor);
      return;
    }

    setBusca(valor);

    if (valor.trim() !== "" && !naPesquisa) {
      // Só vai para a tela de resultados depois que digitar algo
      navigate(ROTA_PESQUISA);
    } else if (valor.trim() === "" && naPesquisa) {
      // Apagou tudo: volta para a tela principal
      navigate(ROTA_PRINCIPAL);
    }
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

          <button className="menu-item pequeno" onClick={() => irPara("/CriarEvento")}>
            <CirclePlus />
            <span>Criar eventos</span>
          </button>
        <button className="menu-item pequeno" onClick={() => irPara("/MeusEventos")}>
            <Calendar />
            <span>Meus Eventos</span>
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
          <label className="campo-pesquisa">
            <input
              ref={campoRef}
              type="text"
              placeholder="Pesquisar..."
              value={busca}
              onChange={aoDigitar}
            />
            <Search />
          </label>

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
              setBusca("");
              setNotificacoesAbertas(false);
              navigate("/PerfilOrg");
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