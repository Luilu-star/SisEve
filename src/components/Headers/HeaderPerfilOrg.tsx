
import { useEffect, useState } from "react";
import {Menu, House, CalendarClock, CircleCheckBig, LogOut, Calendar, CirclePlus} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import "../../styles/Global.css";
import IFCE from "../../assets/IFCE.webp";

const itensMenu = [
  { rotulo: "Início", Icone: House, rota: "/PrincipalOrg" },
  { rotulo: "Minhas Inscrições", Icone: CircleCheckBig, rota: "/InscricoesOrg" },
  { rotulo: "Listas de espera", Icone: CalendarClock, rota: "/EsperaOrg" },
];

function HeaderPerfilOrg() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    if (!menuAberto) return;

    const fechar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuAberto(false);
    };

    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [menuAberto]);

  const irPara = (rota: string) => {
    setMenuAberto(false);
    navigate(rota);
  };

  return (
    <>
      <div
        className={menuAberto ? "menu-fundo aberto" : "menu-fundo"}
        onClick={() => setMenuAberto(false)}
      />

      <aside className={menuAberto ? "menu-lateral aberto" : "menu-lateral"}>
        <div className="menu-topo">
          <button
            className="botao-menu"
            onClick={() => setMenuAberto(false)}
            aria-label="Fechar menu"
          >
            <Menu />
          </button>

          <span className="Sis">
            Sis<span className="Eve">Eve</span>
          </span>
        </div>

        <nav>
          {itensMenu.map(({ rotulo, Icone, rota }) => (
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

        <button
          className="menu-item pequeno sair"
          onClick={() => irPara("/")}
        >
          <LogOut />
          <span>Sair</span>
        </button>
      </aside>

      <header className="header">
        <div className="header-grupo">
          <button
            className="botao-menu"
            onClick={() => setMenuAberto(true)}
            aria-label="Abrir menu"
          >
            <Menu />
          </button>

          <div className="logo">
            <img src={IFCE} alt="Instituto Federal Ceará" />
          </div>
        </div>
      </header>
    </>
  );
}

export default HeaderPerfilOrg;
