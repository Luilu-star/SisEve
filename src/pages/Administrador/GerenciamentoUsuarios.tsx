import { useEffect, useMemo, useState } from "react";
import {UserRound} from "lucide-react";
import HeaderAdmU from "../../components/Headers//Administrador/HeaderAdmU";
import "../../styles/Administrador/GerenciamentoUsuarios.css";

/* ---------- Tipos e dados ---------- */

type TipoUsuario = "Participante" | "Organizador" | "Administrador";
type Status = "Ativo" | "Inativo";

type Usuario = {
  id: number;
  nome: string;
  email: string;
  tipo: TipoUsuario;
  status: Status;
  cadastro: string;
};

const PERMISSOES = [
  "Visualizar Eventos",
  "Realizar Inscrições",
  "Visualizar Certificados",
  "Gerenciar Eventos",
  "Gerenciar Usuários",
] as const;

// Permissões padrão de cada tipo (índices de PERMISSOES)
const PERMISSOES_PADRAO: Record<TipoUsuario, string[]> = {
  Participante: PERMISSOES.slice(0, 3),
  Organizador: PERMISSOES.slice(0, 4),
  Administrador: [...PERMISSOES],
};

const USUARIOS_INICIAIS: Usuario[] = [
  { id: 1, nome: "Ana Beatriz Lima", email: "ana.lima@email.com", tipo: "Participante", status: "Inativo", cadastro: "01/09/2026" },
  { id: 2, nome: "Carlos Eduardo Souza", email: "carlos.souza@email.com", tipo: "Participante", status: "Ativo", cadastro: "02/09/2026" },
  { id: 3, nome: "Mariana Costa", email: "mariana.costa@email.com", tipo: "Participante", status: "Inativo", cadastro: "10/08/2026" },
  { id: 4, nome: "João Pedro Alves", email: "joao.alves@email.com", tipo: "Organizador", status: "Ativo", cadastro: "25/08/2026" },
  { id: 5, nome: "Fernanda Rocha", email: "fernanda.rocha@email.com", tipo: "Participante", status: "Ativo", cadastro: "05/09/2026" },
  { id: 6, nome: "Rafael Menezes", email: "rafael.menezes@email.com", tipo: "Organizador", status: "Inativo", cadastro: "30/07/2026" },
];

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

const IconCheck = ({ size = 22 }: IconProps) => (
  <svg {...svgBase(size)}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.5 2.8 2.8L16.5 9.5" />
  </svg>
);

const IconCirculo = ({ size = 22 }: IconProps) => (
  <svg {...svgBase(size)}>
    <circle cx="12" cy="12" r="9" />
  </svg>
);

/* ---------- Componente da página ---------- */

export default function GerenciamentoUsuarios() {
  const fotoPerfil = localStorage.getItem("fotoPerfil");
  const [usuarios, setUsuarios] = useState<Usuario[]>(USUARIOS_INICIAIS);
  const [busca, setBusca] = useState("");
  const [filtroTipo, setFiltroTipo] = useState<"Todos" | TipoUsuario>("Todos");
  const [filtroStatus, setFiltroStatus] = useState<"Todos" | Status>("Todos");

  // Menu "⋮" aberto (id do usuário) e modal de permissões
  const [menuAbertoId, setMenuAbertoId] = useState<number | null>(null);
  const [usuarioEditando, setUsuarioEditando] = useState<Usuario | null>(null);
  const [usuarioDesativando, setUsuarioDesativando] = useState<Usuario | null>(null);
  const [tipoEditado, setTipoEditado] = useState<TipoUsuario>("Participante");
  const [permissoesEditadas, setPermissoesEditadas] = useState<string[]>([]);

  const usuariosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return usuarios.filter((u) => {
      const bateBusca =
        !termo ||
        u.nome.toLowerCase().includes(termo) ||
        u.email.toLowerCase().includes(termo);
      const bateTipo = filtroTipo === "Todos" || u.tipo === filtroTipo;
      const bateStatus = filtroStatus === "Todos" || u.status === filtroStatus;
      return bateBusca && bateTipo && bateStatus;
    });
  }, [usuarios, busca, filtroTipo, filtroStatus]);

  // Fecha o menu ao clicar fora
  useEffect(() => {
    if (menuAbertoId === null) return;
    const fechar = () => setMenuAbertoId(null);
    document.addEventListener("click", fechar);
    return () => document.removeEventListener("click", fechar);
  }, [menuAbertoId]);

  // Fecha os modais com Esc
  useEffect(() => {
    if (!usuarioEditando && !usuarioDesativando) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setUsuarioEditando(null);
        setUsuarioDesativando(null);
      }
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [usuarioEditando, usuarioDesativando]);

  const abrirModal = (u: Usuario) => {
    setUsuarioEditando(u);
    setTipoEditado(u.tipo);
    setPermissoesEditadas(PERMISSOES_PADRAO[u.tipo]);
    setMenuAbertoId(null);
  };

  const mudarTipo = (tipo: TipoUsuario) => {
    setTipoEditado(tipo);
    setPermissoesEditadas(PERMISSOES_PADRAO[tipo]);
  };

  const alternarPermissao = (p: string) => {
    setPermissoesEditadas((atual) =>
      atual.includes(p) ? atual.filter((x) => x !== p) : [...atual, p]
    );
  };

  const salvar = () => {
    if (!usuarioEditando) return;
    // TODO: enviar permissoesEditadas para a API
    setUsuarios((lista) =>
      lista.map((u) => (u.id === usuarioEditando.id ? { ...u, tipo: tipoEditado } : u))
    );
    setUsuarioEditando(null);
  };

  const pedirDesativacao = (u: Usuario) => {
    setUsuarioDesativando(u);
    setMenuAbertoId(null);
  };

  const confirmarDesativacao = () => {
    if (!usuarioDesativando) return;
    // TODO: chamar a API para desativar o usuário
    setUsuarios((lista) =>
      lista.map((u) => (u.id === usuarioDesativando.id ? { ...u, status: "Inativo" as Status } : u))
    );
    setUsuarioDesativando(null);
  };

  const alternarStatus = (id: number) => {
    setUsuarios((lista) =>
      lista.map((u) =>
        u.id === id ? { ...u, status: u.status === "Ativo" ? "Inativo" : "Ativo" } : u
      )
    );
    setMenuAbertoId(null);
  };

  const excluir = (id: number) => {
    setUsuarios((lista) => lista.filter((u) => u.id !== id));
    setMenuAbertoId(null);
  };

  return (
    <div className="gu-layout">
      {/* ---------- Conteúdo ---------- */}
      <main className="gu-conteudo">
        <HeaderAdmU />

        <section className="gu-barra">
          <label className="gu-busca">
            <input
              type="search"
              placeholder="Pesquisar..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              aria-label="Pesquisar usuários"
            />
            <IconBusca />
          </label>

          <div className="gu-filtros">
            <label className="gu-filtro">
              <span className="gu-filtro-rotulo">Tipo de usuário</span>
              <select
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value as typeof filtroTipo)}
              >
                <option value="Todos">Todos</option>
                <option value="Participante">Participante</option>
                <option value="Organizador">Organizador</option>
                <option value="Administrador">Administrador</option>
              </select>
              <IconSeta />
            </label>

            <label className="gu-filtro">
              <span className="gu-filtro-rotulo">Status</span>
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
          </div>
        </section>

        <div className="gu-tabela-wrapper">
          <table className="gu-tabela">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Tipo de usuário</th>
                <th>Status</th>
                <th>Data de cadastro</th>
                <th className="gu-col-acoes">Ações</th>
              </tr>
            </thead>
            <tbody>
              {usuariosFiltrados.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="gu-nome">
                      <span className="gu-avatar">
                        {fotoPerfil ? (
                          <img className="icone-usuario" src={fotoPerfil} alt="Foto de perfil" />
                          ) : (
              <UserRound />
            )}
                      </span>
                      <span>{u.nome}</span>
                    </div>
                  </td>
                  <td className="gu-email">{u.email}</td>
                  <td>
                    <span className={`gu-pill gu-pill--${u.tipo.toLowerCase()}`}>{u.tipo}</span>
                  </td>
                  <td>
                    <span className={`gu-pill gu-pill--${u.status.toLowerCase()}`}>{u.status}</span>
                  </td>
                  <td>
                    <span className="gu-data">
                      <IconCalendario />
                      {u.cadastro}
                    </span>
                  </td>
                  <td className="gu-col-acoes">
                    <div className="gu-acoes">
                      <button
                        type="button"
                        className="gu-btn-mais"
                        aria-label={`Ações para ${u.nome}`}
                        aria-haspopup="menu"
                        aria-expanded={menuAbertoId === u.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setMenuAbertoId(menuAbertoId === u.id ? null : u.id);
                        }}
                      >
                        <IconMais />
                      </button>

                      {menuAbertoId === u.id && (
                        <ul className="gu-menu" role="menu" onClick={(e) => e.stopPropagation()}>
                          <li role="none">
                            <button type="button" role="menuitem" onClick={() => abrirModal(u)}>
                              Editar permissões
                            </button>
                          </li>
                          <li role="none">
                            <button type="button" role="menuitem" onClick={() =>
                                u.status === "Ativo" ? pedirDesativacao(u) : alternarStatus(u.id)
                              }
                            >
                              {u.status === "Ativo" ? "Desativar usuário" : "Ativar usuário"}
                            </button>
                          </li>
                          <li role="none">
                            <button
                              type="button"
                              role="menuitem"
                              className="gu-menu-perigo"
                              onClick={() => excluir(u.id)}
                            >
                              Excluir usuário
                            </button>
                          </li>
                        </ul>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {usuariosFiltrados.length === 0 && (
                <tr>
                  <td colSpan={6} className="gu-vazio">
                    Nenhum usuário encontrado. Ajuste a pesquisa ou os filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* ---------- Modal de permissões ---------- */}
      {usuarioEditando && (
        <div className="gu-overlay" onClick={() => setUsuarioEditando(null)}>
          <div
            className="gu-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gu-modal-titulo"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="gu-modal-titulo">Editar permissões do usuário</h2>

            <label className="gu-modal-rotulo" htmlFor="gu-tipo">
              Tipo de usuário
            </label>
            <div className="gu-select">
              <select
                id="gu-tipo"
                value={tipoEditado}
                onChange={(e) => mudarTipo(e.target.value as TipoUsuario)}
              >
                <option value="Participante">Participante</option>
                <option value="Organizador">Organizador</option>
                <option value="Administrador">Administrador</option>
              </select>
              <IconSeta />
            </div>

            <h3 className="gu-modal-rotulo">Permissões</h3>
            <ul className="gu-permissoes">
              {PERMISSOES.map((p) => {
                const marcada = permissoesEditadas.includes(p);
                return (
                  <li key={p}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={marcada}
                      className={`gu-permissao ${marcada ? "gu-permissao--marcada" : ""}`}
                      onClick={() => alternarPermissao(p)}
                    >
                      {marcada ? <IconCheck /> : <IconCirculo />}
                      <span>{p}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="gu-modal-rodape">
              <button type="button" className="gu-btn-salvar" onClick={salvar}>
                Salvar alterações
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------- Popup de desativar usuário ---------- */}
      {usuarioDesativando && (
        <div className="gu-overlay" onClick={() => setUsuarioDesativando(null)}>
          <div
            className="gu-modal gu-modal--confirmar"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="gu-desativar-titulo"
            aria-describedby="gu-desativar-texto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="gu-desativar-titulo">Desativar Usuário?</h2>

            <div id="gu-desativar-texto" className="gu-confirmar-texto">
              <p className="gu-confirmar-pergunta">Tem certeza que deseja desativar esta conta?</p>
              <p className="gu-confirmar-aviso">O usuário não poderá mais acessar o sistema.</p>
            </div>

            <div className="gu-confirmar-botoes">
              <button
                type="button"
                className="gu-btn-cancelar"
                autoFocus
                onClick={() => setUsuarioDesativando(null)}
              >
                Cancelar
              </button>
              <button type="button" className="gu-btn-perigo" onClick={confirmarDesativacao}>
                Desativar Usuário
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}