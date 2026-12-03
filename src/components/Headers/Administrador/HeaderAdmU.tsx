
import { useEffect, useState } from "react";
import {
  Menu,
  Users,
  CalendarDays,
  LogOut,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import "../../../styles/Global.css";
import "../../../styles/HeaderAdm.css";

// Rotas do menu lateral
const itensMenu = [
  { rotulo: "Usuários", Icone: Users, rota: "/Usuarios" },
  { rotulo: "Eventos", Icone: CalendarDays, rota: "/EventosAdm" },
];

function HeaderAdmU() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [menuAberto, setMenuAberto] = useState(false);

  // Fechar com ESC
  useEffect(() => {
    if (!menuAberto) return;

    const fechar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuAberto(false);
    };

    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [menuAberto]);

  // Navegação
  const irPara = (rota: string) => {
    setMenuAberto(false);
    navigate(rota);
  };

  return (
    <>
      {/* FUNDO */}
      <div
        className={`menu-fundo ${menuAberto ? "aberto" : ""}`}
        onClick={() => setMenuAberto(false)}
      />

      {/* MENU LATERAL */}
      <aside className={`menu-lateral ${menuAberto ? "aberto" : ""}`}>

        <div className="menu-topo">
          <button
            className="adm-botao-fechar"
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
              className={
                pathname.toLowerCase() === rota.toLowerCase()
                  ? "menu-item ativo"
                  : "menu-item"
              }
              onClick={() => irPara(rota)}
            >
              <Icone />
              <span>{rotulo}</span>
            </button>
          ))}
        </nav>

        <button
          className="menu-item pequeno sair"
          onClick={() => irPara("/")}
        >
          <LogOut />
          <span>Sair</span>
        </button>
      </aside>

      {/* HEADER */}
      <header className="header-adm">

        <button
          className="adm-botao-abrir"
          onClick={() => setMenuAberto(true)}
          aria-label="Abrir menu"
          aria-expanded={menuAberto}
        >
          <Menu />
        </button>

        <div className="edit-topo">
          <h1>Gerenciamento de Usuários</h1>
          <p className="subtitulo">
            Visualise, pesquise e gerencie os usuários cadastrados no sistema
          </p>
        </div>

      </header>
    </>
  );
}

export default HeaderAdmU;
