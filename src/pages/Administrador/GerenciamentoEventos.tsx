import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { eventos as eventosDoSite } from "../Usuario/TelaEvento"; // ajuste o caminho da sua TelaEvento
import HeaderAdmE from "../../components/Headers/Administrador/HeaderAdmE";
import "../../styles/Administrador/GerenciamentoEventos.css";

/* ---------- Tipos e dados ---------- */

type Categoria = "Palestra" | "Oficina" | "Curso" | "Evento esportivo";
type Status = "Ativo" | "Inativo";

type Evento = {
  id: string;
  nome: string;
  local: string;
  categoria: Categoria;
  status: Status;
  data: string;
  imagem?: string; // URL da foto do evento (se não tiver, mostra o quadrado cinza)
};

const CATEGORIAS: Categoria[] = ["Palestra", "Oficina", "Curso", "Evento esportivo"];

// Vem dos mesmos eventos usados na TelaEvento (exportados de lá)
const EVENTOS_INICIAIS: Evento[] = eventosDoSite.map((e) => ({
  id: e.id,
  nome: e.titulo,
  local: e.local,
  categoria: e.categoria as Categoria,
  status: e.status as Status,
  data: e.data,
  imagem: e.imagem,
}));

/* ---------- Ícones (SVG inline, sem dependências) ---------- */

type IconProps = { size?: number };

const svgBase = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

const IconBusca = ({ size = 20 }: IconProps) => (
  <svg {...svgBase(size)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </svg>
);

const IconCalendario = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}>
    <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
    <path d="M8 3.5v3M16 3.5v3M4 10h16" />
  </svg>
);

const IconSeta = ({ size = 18 }: IconProps) => (
  <svg {...svgBase(size)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const IconMais = ({ size = 20 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <circle cx="12" cy="5" r="1.8" />
    <circle cx="12" cy="12" r="1.8" />
    <circle cx="12" cy="19" r="1.8" />
  </svg>
);

const IconOlho = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}>
    <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
    <circle cx="12" cy="12" r="2.8" />
  </svg>
);

const IconEditar = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}>
    <path d="M11 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V13" />
    <path d="M18.4 3.6a1.9 1.9 0 0 1 2.7 2.7L12 15.4 8.5 16l.6-3.5 9.3-8.9Z" />
  </svg>
);

const IconProibido = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}>
    <circle cx="12" cy="12" r="9" />
    <path d="m5.6 5.6 12.8 12.8" />
  </svg>
);

const IconAtivar = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.5 2.8 2.8L16.5 9.5" />
  </svg>
);

/* ---------- Componente da página ---------- */

export default function GerenciamentoEventos() {
  const navigate = useNavigate();
  const [eventos, setEventos] = useState<Evento[]>(EVENTOS_INICIAIS);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState<"Todos" | Status>("Todos");
  const [filtroCategoria, setFiltroCategoria] = useState<"Todas" | Categoria>("Todas");

  // Menu "⋮" aberto (id do evento) e popup de desativar
  const [menuAbertoId, setMenuAbertoId] = useState<string | null>(null);
  const [eventoDesativando, setEventoDesativando] = useState<Evento | null>(null);

  // Ids de eventos cuja imagem falhou ao carregar (mostra o quadrado cinza no lugar)
  const [imagensComErro, setImagensComErro] = useState<string[]>([]);

  const eventosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return eventos.filter((ev) => {
      const bateBusca =
        !termo ||
        ev.nome.toLowerCase().includes(termo) ||
        ev.local.toLowerCase().includes(termo);
      const bateStatus = filtroStatus === "Todos" || ev.status === filtroStatus;
      const bateCategoria = filtroCategoria === "Todas" || ev.categoria === filtroCategoria;
      return bateBusca && bateStatus && bateCategoria;
    });
  }, [eventos, busca, filtroStatus, filtroCategoria]);

  // Fecha o menu ao clicar fora
  useEffect(() => {
    if (menuAbertoId === null) return;
    const fechar = () => setMenuAbertoId(null);
    document.addEventListener("click", fechar);
    return () => document.removeEventListener("click", fechar);
  }, [menuAbertoId]);

  // Fecha o popup com Esc
  useEffect(() => {
    if (!eventoDesativando) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEventoDesativando(null);
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [eventoDesativando]);

  const visualizar = (ev: Evento) => {
    navigate(`/EventoAdm/${ev.id}`);
    setMenuAbertoId(null);
  };

  const editar = (ev: Evento) => {
    navigate(`/EditarEventoAdm/${ev.id}`);
    setMenuAbertoId(null);
  };

  const pedirDesativacao = (ev: Evento) => {
    setEventoDesativando(ev);
    setMenuAbertoId(null);
  };

  const confirmarDesativacao = () => {
    if (!eventoDesativando) return;
    // TODO: chamar a API para desativar o evento
    setEventos((lista) =>
      lista.map((ev) =>
        ev.id === eventoDesativando.id ? { ...ev, status: "Inativo" as Status } : ev
      )
    );
    setEventoDesativando(null);
  };

  const ativar = (id: string) => {
    // TODO: chamar a API para ativar o evento
    setEventos((lista) =>
      lista.map((ev) => (ev.id === id ? { ...ev, status: "Ativo" as Status } : ev))
    );
    setMenuAbertoId(null);
  };

  return (
    <div className="ge-layout">
      {/* ---------- Conteúdo ---------- */}
      <main className="ge-conteudo">
        <HeaderAdmE />


        <section className="ge-barra">
          <label className="ge-busca">
            <input
              type="search"
              placeholder="Pesquisar..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              aria-label="Pesquisar eventos"
            />
            <IconBusca />
          </label>

          <div className="ge-filtros">
            <label className="ge-filtro">
              <span className="ge-filtro-rotulo">Status</span>
              <select
                value={filtroStatus}
                onChange={(e) => setFiltroStatus(e.target.value as typeof filtroStatus)}
              >
                <option value="Todos">Todos</option>
                <option value="Ativo">Ativo</option>
                <option value="Inativo">Inativo</option>
              </select>
              <IconSeta />
            </label>

            <label className="ge-filtro">
              <span className="ge-filtro-rotulo">Categoria</span>
              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value as typeof filtroCategoria)}
              >
                <option value="Todas">Todas</option>
                {CATEGORIAS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <IconSeta />
            </label>
          </div>
        </section>

        <div className="ge-tabela-wrapper">
          <table className="ge-tabela">
            <thead>
              <tr>
                <th>Eventos</th>
                <th>Data</th>
                <th>Categoria</th>
                <th>Status</th>
                <th className="ge-col-acoes">Ações</th>
              </tr>
            </thead>
            <tbody>
              {eventosFiltrados.map((ev) => (
                <tr key={ev.id}>
                  <td>
                    <div className="ge-nome">
                      {ev.imagem && !imagensComErro.includes(ev.id) ? (
                        <img
                          className="ge-imagem"
                          src={ev.imagem}
                          alt={`Foto do evento ${ev.nome}`}
                          onError={() => setImagensComErro((lista) => [...lista, ev.id])}
                        />
                      ) : (
                        <span className="ge-imagem ge-imagem--vazia" aria-hidden />
                      )}
                      <div className="ge-info">
                        <span className="ge-info-nome">{ev.nome}</span>
                        <span className="ge-info-local">{ev.local}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="ge-data">
                      <IconCalendario />
                      {ev.data}
                    </span>
                  </td>
                  <td>
                    <span className="ge-pill ge-pill--categoria">{ev.categoria}</span>
                  </td>
                  <td>
                    <span className={`ge-pill ge-pill--${ev.status.toLowerCase()}`}>{ev.status}</span>
                  </td>
                  <td className="ge-col-acoes">
                    <div className="ge-acoes">
                      <button
                        type="button"
                        className="ge-btn-mais"
                        aria-label={`Ações para ${ev.nome}`}
                        aria-haspopup="menu"
                        aria-expanded={menuAbertoId === ev.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setMenuAbertoId(menuAbertoId === ev.id ? null : ev.id);
                        }}
                      >
                        <IconMais />
                      </button>

                      {menuAbertoId === ev.id && (
                        <ul className="ge-menu" role="menu" onClick={(e) => e.stopPropagation()}>
                          <li role="none">
                            <button type="button" role="menuitem" onClick={() => visualizar(ev)}>
                              <IconOlho />
                              Visualizar Evento
                            </button>
                          </li>
                          <li role="none">
                            <button type="button" role="menuitem" onClick={() => editar(ev)}>
                              <IconEditar />
                              Editar Evento
                            </button>
                          </li>
                          <li role="none">
                            {ev.status === "Ativo" ? (
                              <button
                                type="button"
                                role="menuitem"
                                className="ge-menu-perigo"
                                onClick={() => pedirDesativacao(ev)}
                              >
                                <IconProibido />
                                Desativar Evento
                              </button>
                            ) : (
                              <button type="button" role="menuitem" onClick={() => ativar(ev.id)}>
                                <IconAtivar />
                                Ativar Evento
                              </button>
                            )}
                          </li>
                        </ul>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {eventosFiltrados.length === 0 && (
                <tr>
                  <td colSpan={5} className="ge-vazio">
                    Nenhum evento encontrado. Ajuste a pesquisa ou os filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* ---------- Popup de desativar evento ---------- */}
      {eventoDesativando && (
        <div className="ge-overlay" onClick={() => setEventoDesativando(null)}>
          <div
            className="ge-modal ge-modal--confirmar"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="ge-desativar-titulo"
            aria-describedby="ge-desativar-texto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="ge-desativar-titulo">Desativar Evento?</h2>

            <div id="ge-desativar-texto" className="ge-confirmar-texto">
              <p className="ge-confirmar-pergunta">Tem certeza que deseja desativar este evento?</p>
              <p className="ge-confirmar-aviso">
                O evento deixará de ficar disponível para inscrições.
              </p>
            </div>

            <div className="ge-confirmar-botoes">
              <button
                type="button"
                className="ge-btn-cancelar"
                autoFocus
                onClick={() => setEventoDesativando(null)}
              >
                Cancelar
              </button>
              <button type="button" className="ge-btn-perigo" onClick={confirmarDesativacao}>
                Desativar Evento
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}