import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ChevronDown,
  Calendar,
  MapPin,
  Users,
  Eye,
  SquarePen,
} from "lucide-react";

import HeaderOrg from "../../components/Headers/HeaderOrg";
import "../../styles/Organizador/MeusEventos.css";

type Status = "Publicado" | "Em andamento" | "Encerrado";

type Evento = {
  id: string;
  nome: string;
  data: string; // AAAA-MM-DD
  local: string;
  inscritos: number;
  vagas: number;
  status: Status;
  categoria: string;
};

// Dados de exemplo (depois virão do backend)
const eventos: Evento[] = [
  { id: "1", nome: "Hackaton", data: "2026-10-31", local: "Auditório", inscritos: 130, vagas: 150, status: "Publicado", categoria: "Tecnologia" },
  { id: "2", nome: "Semana de Pesquisa", data: "2026-11-12", local: "Laboratório 4", inscritos: 80, vagas: 100, status: "Em andamento", categoria: "Pesquisa" },
  { id: "3", nome: "Setembro Amarelo", data: "2026-09-10", local: "Pátio central", inscritos: 60, vagas: 60, status: "Encerrado", categoria: "Saúde" },
  { id: "4", nome: "Metodologias Ativas", data: "2026-12-05", local: "Sala 10", inscritos: 20, vagas: 40, status: "Publicado", categoria: "Educação" },
  { id: "5", nome: "Feira de Ciências", data: "2026-08-20", local: "Ginásio", inscritos: 200, vagas: 200, status: "Encerrado", categoria: "Pesquisa" },
];

const statusLista: Status[] = ["Publicado", "Em andamento", "Encerrado"];
const categorias = Array.from(new Set(eventos.map((e) => e.categoria)));

// "2026-10-31" -> "31 de outubro"
function formatarData(iso: string) {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
  });
}

function classeStatus(status: Status) {
  if (status === "Publicado") return "me-status publicado";
  if (status === "Em andamento") return "me-status andamento";
  return "me-status encerrado";
}

export default function MeusEventos() {
  const navigate = useNavigate();

  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState("");
  const [categoria, setCategoria] = useState("");
  const [data, setData] = useState("");

  const total = eventos.length;
  const publicados = eventos.filter((e) => e.status === "Publicado").length;
  const andamento = eventos.filter((e) => e.status === "Em andamento").length;
  const encerrados = eventos.filter((e) => e.status === "Encerrado").length;

  const filtrados = eventos.filter((e) => {
    if (busca && !e.nome.toLowerCase().includes(busca.toLowerCase())) return false;
    if (status && e.status !== status) return false;
    if (categoria && e.categoria !== categoria) return false;
    if (data && e.data !== data) return false;
    return true;
  });

  return (
    <div className="me-page">
      <HeaderOrg />

      <main className="me-main">
        <h1 className="me-titulo">Eventos</h1>

        {/* ===== RESUMO ===== */}
        <section className="me-resumo">
          <div className="me-resumo-item">
            <span>Eventos totais</span>
            <strong>{total}</strong>
          </div>
          <div className="me-resumo-item">
            <span>Eventos publicados</span>
            <strong>{publicados}</strong>
          </div>
          <div className="me-resumo-item">
            <span>Em andamento</span>
            <strong>{andamento}</strong>
          </div>
          <div className="me-resumo-item">
            <span>Encerrados</span>
            <strong className="vermelho">{encerrados}</strong>
          </div>
        </section>

        {/* ===== FILTROS ===== */}
        <section className="me-filtros">
          <div className="me-filtro me-filtro-busca">
            <Search size={22} />
            <input
              type="text"
              placeholder="Pesquisar eventos..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

          <div className="me-filtro me-filtro-select">
            <select
              aria-label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Status</option>
              {statusLista.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <ChevronDown size={20} />
          </div>

          <div className="me-filtro me-filtro-select">
            <select
              aria-label="Categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="">Categoria</option>
              {categorias.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown size={20} />
          </div>

          <div className="me-filtro me-filtro-data">
            <Calendar size={22} />
            <input
              type="date"
              aria-label="Data"
              value={data}
              onChange={(e) => setData(e.target.value)}
            />
          </div>
        </section>

        {/* ===== TABELA ===== */}
        <section className="me-tabela-wrap">
          <div className="me-tabela">
            <div className="me-linha me-cabecalho">
              <span>Evento</span>
              <span>Data</span>
              <span>Local</span>
              <span>Inscrições</span>
              <span>Status</span>
              <span className="me-centro">Ações</span>
            </div>

            {filtrados.length === 0 && (
              <p className="me-vazio">Nenhum evento encontrado.</p>
            )}

            {filtrados.map((e) => (
              <div className="me-linha" key={e.id}>
                <strong className="me-nome">{e.nome}</strong>

                <span className="me-celula">
                  <Calendar size={26} />
                  {formatarData(e.data)}
                </span>

                <span className="me-celula">
                  <MapPin size={26} />
                  {e.local}
                </span>

                <span className="me-celula">
                  <Users size={26} />
                  {e.inscritos}/{e.vagas}
                </span>

                <span>
                  <span className={classeStatus(e.status)}>{e.status}</span>
                </span>

                <span className="me-acoes">
                  <button
                    type="button"
                    aria-label={`Ver ${e.nome}`}
                    onClick={() => navigate(`/EventoOrg/${e.id}`)}
                  >
                    <Eye size={26} />
                  </button>
                  <button
                    type="button"
                    aria-label={`Editar ${e.nome}`}
                    onClick={() => navigate(`/EditarEvento/${e.id}`)}
                  >
                    <SquarePen size={26} />
                  </button>
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}