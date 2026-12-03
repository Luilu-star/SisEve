import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Clock,
  Calendar,
  MapPin,
  User,
  CircleCheckBig,
  CircleX,
  Plus,
  Info,
  Laptop,
  UserSearch,
} from "lucide-react";

import HeaderAdm from "../../components/Headers/Administrador/HeaderAdm";
import "../../styles/Usuario/Telas.css";
import fundo from "../../assets/fundo.png";

// eslint-disable-next-line react-refresh/only-export-components
export const eventos = [
  {
    id: "1",
    titulo: "Tech MeetUp! – Hackaton voltado a causas ambientais.",
    tags: ["#Tecnologia", "#MeioAmbiente"],
    descricao:
      "O Tech MeetUp um evento focado no fomento da criatividade do público para causas diversas, e nessa edição do evento...Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus et tincidunt sem. Sed efficitur id nisl nec tempor. Suspendisse vestibulum nulla semper vehicula placerat. Sed suscipit a nisl eu hendrerit.",
    horario: "13:00 – 18:00",
    data: "12 de fevereiro",
    local: "Laboratório 4",
    organizador: "Prof. Michael Lopes",
    vagas: 20,
    imagem: fundo,
    categoria: "Oficina", // ajuste para a categoria certa
    status: "Ativo",
  },
];

const cargos = [
  {
    nome: "Programador",
    desc: "Responsável pelas ideias e pelo desenvolvimento ativo no evento",
    Icone: Laptop,
  },
  {
    nome: "Espectador",
    desc: "Presença essencial para o engajamento dos envolvidos no desenvolvimento",
    Icone: UserSearch,
  },
];

export default function TelaEvento() {
  const { id } = useParams();
    const navigate = useNavigate();
  const evento = eventos.find((e) => e.id === id);

  // etapa: "detalhes" | "cargo" | "confirmado" | "cancelado"
  const [etapa, setEtapa] = useState("detalhes");
  const [cargo, setCargo] = useState("");

  if (!evento) {
    return (
      <div className="evento-page">
        <HeaderAdm />
        <p className="ev-vazio">Evento não encontrado.</p>
      </div>
    );
  }

  const vagas = evento.vagas - (etapa === "confirmado" ? 1 : 0);

  return (
    <div className="evento-page">
      <HeaderAdm />

      <main className="ev-main">
        {/* COLUNA ESQUERDA */}
        <section className="ev-info">
          <h1>{evento.titulo}</h1>

          <div className="ev-tags">
            {evento.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          <p className="ev-desc">{evento.descricao}</p>

          <div className="ev-dados">
            <div>
              <strong>
                Horário <Clock size={24} strokeWidth={2} />
              </strong>
              <span>{evento.horario}</span>
            </div>
            <div>
              <strong>
                Data <Calendar size={24} strokeWidth={2} />
              </strong>
              <span>{evento.data}</span>
            </div>
            <div className="ev-dados-local">
              <strong>
                Local <MapPin size={24} strokeWidth={2} />
              </strong>
              <span>{evento.local}</span>
            </div>
          </div>
        </section>

        {/* LADO DIREITO */}
        <section className="ev-lado">
          {etapa === "detalhes" && (
            <>
              <div className="ev-org">
                <div className="ev-avatar">
                  <User size={24} />
                </div>

                <div className="ev-org-nome">
                  <strong>{evento.organizador}</strong>
                  <span>Organizador do evento</span>
                </div>

                <button className="ev-mais" aria-label="Seguir organizador">
                  <Plus size={20} />
                </button>
              </div>

              <div className="ev-imagem-box">
                <img src={evento.imagem} alt={evento.titulo} />
              </div>
            </>
          )}

          {etapa === "cargo" && (
            <div className="ev-card">
              <div className="ev-card-topo">
                <h2>Assumir algum cargo?</h2>
                <p>Escolha o seu cargo para este evento.</p>
              </div>

              <div className="ev-cargos">
                {cargos.map(({ nome, desc, Icone }) => (
                  <button
                    key={nome}
                    className="ev-cargo"
                    aria-pressed={cargo === nome}
                    onClick={() => setCargo(nome)}
                  >
                    {cargo === nome && (
                      <span className="ev-cargo-check">
                        <CircleCheckBig size={14} strokeWidth={3} />
                      </span>
                    )}
                    <Icone size={44} strokeWidth={1.5} />
                    <strong>{nome}</strong>
                    <span>{desc}</span>
                  </button>
                ))}
              </div>

              <button
                className="ev-btn ev-btn-centro"
                disabled={!cargo}
                onClick={() => setEtapa("confirmado")}
              >
                Confirmar inscrição
              </button>
            </div>
          )}

          {etapa === "confirmado" && (
            <div className="ev-card ev-card-confirmado">
              <h2>
                Presença confirmada
                <br />
                com sucesso!
              </h2>

              <div className="ev-check" aria-hidden="true">
                <CircleCheckBig size={132} strokeWidth={1} />
              </div>

              <p className="ev-aviso">
                Sua presença pode ser cancelada em até 2h após a inscrição,
                nesta mesma tela.
              </p>
            </div>
          )}

          {etapa === "cancelado" && (
            <div className="ev-card ev-card-confirmado ev-card-cancelado">
              <h2>
                Inscrição cancelada
                <br />
                com sucesso!
              </h2>

              <div className="ev-check ev-check-cancelado" aria-hidden="true">
                <CircleX size={132} strokeWidth={1} />
              </div>

              <p className="ev-aviso">
                Você pode se inscrever novamente enquanto houver vagas
                disponíveis.
              </p>
            </div>
          )}

          {etapa === "confirmado" && (
            <button
              className="ev-btn ev-btn-perigo ev-btn-centro"
              onClick={() => {
                setCargo("");
                setEtapa("cancelado");
              }}
            >
              Cancelar inscrição
            </button>
          )}

          {etapa === "cancelado" && (
            <button
              className="ev-btn ev-btn-centro"
              onClick={() => navigate("/principal")}
            >
              Voltar aos eventos
            </button>
          )}

          {(etapa === "detalhes" || etapa === "cargo") && (
            <div className="ev-linha">
              <span className="ev-vagas">
                <Info size={20} />
                <u>
                  {vagas} vagas
                  <br />
                  disponíveis
                </u>
              </span>
              <button
                className="ev-btn"
                disabled={vagas <= 0}
                onClick={() => setEtapa("cargo")}
              >
                Inscrever-se
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}