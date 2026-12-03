import { useMemo, useState } from "react";
import "../../styles/Organizador/EventoOrg.css";

import {
  CalendarCheck2,
  CheckCircle2,
  Clock,
  FileText,
  Filter,
  MapPin,
  MoreVertical,
  Search,
  UserRound,
  Users,
} from "lucide-react";

import HeaderEventoOrg from "../../components/Headers/HeaderEventoOrg";
import imagemEvento from "../../assets/Evento_2.png";

type Participante = {
  id: string;
  nome: string;
  email: string;
  inscricao: string;
  presente: boolean;
  horario: string;
};

// Troque pelos dados reais do evento (localStorage)
const EVENTO = {
  titulo: "Palestra sobre IA",
  tags: ["#IA", "#Tecnologia", "#Inovação"],
  descricao:
    "Uma introdução prática sobre Inteligência Artificial, seus impactos no mercado e aplicações no dia a dia.",
  imagemCapa: imagemEvento,
  imagemBanner: imagemEvento,
  data: "18 de agosto de 2026",
  horario: "08:00 - 12:00",
  local: "Auditório - IFCE",
  organizador: "Michael",
  status: "Em andamento",
  vagas: 150,
  inscritos: 80,
  presentes: 62,
  certificados: 18,
};

const PARTICIPANTES: Participante[] = [
  {
    id: "1",
    nome: "Ana Beatriz Souza",
    email: "ana.souza@ifce.edu.br",
    inscricao: "#00123",
    presente: true,
    horario: "08:00",
  },
  {
    id: "2",
    nome: "Bruno Almeida Lima",
    email: "bruno.almeida@ifce.edu.br",
    inscricao: "#00124",
    presente: false,
    horario: "09:47",
  },
];

const porcentagem = (parte: number, total: number) =>
  total > 0 ? Math.round((parte / total) * 100) : 0;

function EventoOrg() {
  const [busca, setBusca] = useState("");

  const participantesFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return PARTICIPANTES;

    return PARTICIPANTES.filter(
      (p) =>
        p.nome.toLowerCase().includes(termo) ||
        p.email.toLowerCase().includes(termo)
    );
  }, [busca]);

  const pctInscritos = porcentagem(EVENTO.inscritos, EVENTO.vagas);
  const pctPresenca = porcentagem(EVENTO.presentes, EVENTO.inscritos);
  const pctCertificados = porcentagem(EVENTO.certificados, EVENTO.presentes);

  return (
    <div className="pagina-ev">
      <HeaderEventoOrg />

      {/* TOPO DO EVENTO */}
      <section className="ev-hero">
        <img
          className="ev-hero-capa"
          src={EVENTO.imagemCapa}
          alt={EVENTO.titulo}
        />

        <div className="ev-hero-info">
          <h1 className="ev-hero-titulo">{EVENTO.titulo}</h1>

          <ul className="ev-tags">
            {EVENTO.tags.map((tag) => (
              <li className="ev-tag" key={tag}>
                {tag}
              </li>
            ))}
          </ul>

          <p className="ev-hero-descricao">{EVENTO.descricao}</p>
        </div>

        <img
          className="ev-hero-banner"
          src={EVENTO.imagemBanner}
          alt=""
          aria-hidden="true"
        />
      </section>

      <main className="ev-corpo">
        <div className="ev-coluna">
          {/* INDICADORES */}
          <div className="ev-stats">
            <article className="ev-stat">
              <Users className="ev-stat-icone" />
              <div className="ev-stat-texto">
                <span className="ev-stat-rotulo">Inscritos</span>
                <strong className="ev-stat-valor">{EVENTO.inscritos}</strong>
                <span className="ev-stat-sub">de {EVENTO.vagas} vagas</span>
              </div>
              <div className="ev-progresso">
                <div className="ev-barra">
                  <div
                    className="ev-barra-preenchida"
                    style={{ width: `${pctInscritos}%` }}
                  />
                </div>
                <span className="ev-percentual">{pctInscritos}%</span>
              </div>
            </article>

            <article className="ev-stat">
              <CheckCircle2 className="ev-stat-icone" />
              <div className="ev-stat-texto">
                <span className="ev-stat-rotulo">Lista de Presença</span>
                <strong className="ev-stat-valor">{EVENTO.presentes}</strong>
                <span className="ev-stat-sub">de {EVENTO.inscritos} inscritos</span>
              </div>
              <div className="ev-progresso">
                <div className="ev-barra">
                  <div
                    className="ev-barra-preenchida"
                    style={{ width: `${pctPresenca}%` }}
                  />
                </div>
                <span className="ev-percentual">{pctPresenca}%</span>
              </div>
            </article>

            <article className="ev-stat">
              <FileText className="ev-stat-icone" />
              <div className="ev-stat-texto">
                <span className="ev-stat-rotulo">Certificados Emitidos</span>
                <strong className="ev-stat-valor">{EVENTO.certificados}</strong>
                <span className="ev-stat-sub">de {EVENTO.presentes} presentes</span>
              </div>
              <div className="ev-progresso">
                <div className="ev-barra">
                  <div
                    className="ev-barra-preenchida"
                    style={{ width: `${pctCertificados}%` }}
                  />
                </div>
                <span className="ev-percentual">{pctCertificados}%</span>
              </div>
            </article>

            <article className="ev-stat ev-stat-horario">
              <Clock className="ev-stat-icone" />
              <div className="ev-stat-texto">
                <span className="ev-stat-rotulo">Horário</span>
                <strong className="ev-stat-valor">{EVENTO.horario}</strong>
                <span className="ev-stat-sub">{EVENTO.data}</span>
              </div>
            </article>
          </div>

          {/* LISTA DE PRESENÇA */}
          <section className="ev-lista">
            <div className="ev-lista-topo">
              <h2 className="ev-lista-titulo">Lista de Presença</h2>

              <div className="ev-lista-ferramentas">
                <label className="ev-busca">
                  <input
                    type="text"
                    className="ev-busca-input"
                    placeholder="Pesquisar por participante"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                  />
                  <Search className="ev-busca-icone" />
                </label>

                <button
                  type="button"
                  className="ev-botao-filtro"
                  aria-label="Filtrar participantes"
                >
                  <Filter className="ev-filtro-icone" />
                </button>
              </div>
            </div>

            <div className="ev-tabela">
              <div className="ev-tabela-cabecalho">
                <span className="ev-col-participante">Participante</span>
                <span>Inscrição</span>
                <span>Presença</span>
                <span>Horário</span>
                <span className="ev-col-acoes">Ações</span>
              </div>

              <div className="ev-tabela-corpo">
                {participantesFiltrados.length === 0 ? (
                  <p className="ev-vazio">Nenhum participante encontrado.</p>
                ) : (
                  participantesFiltrados.map((p) => (
                    <div className="ev-linha" key={p.id}>
                      <div className="ev-col-participante ev-participante">
                        <div className="ev-avatar">
                          <UserRound className="ev-avatar-icone" />
                        </div>

                        <div className="ev-participante-dados">
                          <span className="ev-participante-nome">{p.nome}</span>
                          <span className="ev-participante-email">{p.email}</span>
                        </div>
                      </div>

                      <span className="ev-celula">{p.inscricao}</span>

                      <span className="ev-celula">
                        <span
                          className={`ev-pill ${
                            p.presente ? "ev-pill-presente" : "ev-pill-ausente"
                          }`}
                        >
                          {p.presente ? "Presente" : "Ausente"}
                        </span>
                      </span>

                      <span className="ev-celula">{p.horario}</span>

                      <span className="ev-celula ev-col-acoes">
                        <button
                          type="button"
                          className="ev-botao-acoes"
                          aria-label={`Ações de ${p.nome}`}
                        >
                          <MoreVertical className="ev-acoes-icone" />
                        </button>
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        </div>

        {/* INFORMAÇÕES RÁPIDAS */}
        <aside className="ev-info">
          <h2 className="ev-info-titulo">Informações rápidas do evento</h2>

          <div className="ev-info-linha">
            <CalendarCheck2 className="ev-info-icone" />
            <span className="ev-info-texto">{EVENTO.data}</span>
          </div>

          <div className="ev-info-linha">
            <Clock className="ev-info-icone" />
            <span className="ev-info-texto">{EVENTO.horario}</span>
          </div>

          <div className="ev-info-linha">
            <MapPin className="ev-info-icone" />
            <span className="ev-info-texto">{EVENTO.local}</span>
          </div>

          <div className="ev-info-linha">
            <UserRound className="ev-info-icone" />
            <div className="ev-info-bloco">
              <span className="ev-info-texto">Organizador</span>
              <span className="ev-info-destaque">{EVENTO.organizador}</span>
            </div>
          </div>

          <div className="ev-info-linha ev-info-linha-status">
            <FileText className="ev-info-icone" />
            <div className="ev-info-bloco">
              <span className="ev-info-texto">Status do Evento</span>
              <span className="ev-status">{EVENTO.status}</span>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default EventoOrg;