import { useState } from "react";
import "../../styles/Organizador/PerfilOrg.css";

import {
  CalendarCheck2,
  MapPin,
  Clock,
  UserRound
} from "lucide-react";

import fundo from "../../assets/fundo.png";
import imagemEvento from "../../assets/Evento_2.png";
import HeaderPerfilOrg from "../../components/Headers/HeaderPerfilOrg";

type EventoMostra = {
  titulo: string;
  imagem: string;
};

const EVENTO_PADRAO: EventoMostra = {
  titulo: "Desafios e Perspectivas na Educação",
  imagem: imagemEvento,
};

// Troque as imagens abaixo pelas dos seus eventos sediados
const EVENTOS_SEDIADOS_PADRAO: EventoMostra[] = [
  { titulo: "Pesquisa, Ciência e Inovação", imagem: imagemEvento },
  { titulo: "Metodologias Ativas na Educação", imagem: imagemEvento },
];

function lerEventos(): EventoMostra[] {
  try {
    const bruto = localStorage.getItem("eventosMostra");
    return bruto ? JSON.parse(bruto) : [EVENTO_PADRAO];
  } catch {
    return [EVENTO_PADRAO];
  }
}

function lerEventosSediados(): EventoMostra[] {
  try {
    const bruto = localStorage.getItem("eventosSediados");
    return bruto ? JSON.parse(bruto) : EVENTOS_SEDIADOS_PADRAO;
  } catch {
    return EVENTOS_SEDIADOS_PADRAO;
  }
}

type PerfilDados = {
  nome: string;
  email: string;
  matricula: string;
  tipo: string;
  descricao: string;
};

function lerPerfil(): PerfilDados {
  const vazio: PerfilDados = {
    nome: "",
    email: "",
    matricula: "",
    tipo: "",
    descricao: "",
  };

  try {
    const bruto = localStorage.getItem("dadosPerfil");
    return bruto ? { ...vazio, ...JSON.parse(bruto) } : vazio;
  } catch {
    return vazio;
  }
}

function PerfilOrg() {
  const [perfil] = useState<PerfilDados>(lerPerfil);
  const [eventosMostra] = useState<EventoMostra[]>(lerEventos);
  const [eventosSediados] = useState<EventoMostra[]>(lerEventosSediados);
  const [descricaoAberta, setDescricaoAberta] = useState(false);

  const [fotoFundo] = useState<string | null>(() =>
    localStorage.getItem("fotoFundo")
  );

  const [fotoPerfil] = useState<string | null>(() =>
    localStorage.getItem("fotoPerfil")
  );

  const usuarios = {
    nome: perfil.nome || "Nome não informado",
    cargo: perfil.tipo || "Organizador",
    fotoFundo: fotoFundo || fundo,
    fotoPerfil: fotoPerfil
  };

  const eventos = [
    {
      titulo: "Palestra contra o bullying",
      data: "Data a definir",
      horario: "Horário a definir",
      local: "Local a definir"
    },
    {
      titulo: "Semana da Tecnologia",
      data: "Data a definir",
      horario: "Horário a definir",
      local: "Local a definir"
    }
  ];

  return (
    <div className="pagina-org">
      <HeaderPerfilOrg />

      <main className="org-conteudo-principal">
        <section className="org-coluna-esquerda">
          {/* EVENTOS SEDIADOS (substitui Meus Certificados) */}
          <div className="org-card-sediados">
            <h1 className="org-titulo-secao">
              Eventos Sediados
            </h1>

            <div className="org-lista-sediados">
              {eventosSediados.length === 0 ? (
                <p>Nenhum evento sediado ainda.</p>
              ) : (
                eventosSediados.map((evento) => (
                  <img
                    className="org-imagem-sediado"
                    key={evento.titulo}
                    src={evento.imagem}
                    alt={evento.titulo}
                    title={evento.titulo}
                  />
                ))
              )}
            </div>
          </div>

          <div className="org-card-eventos">
            <h1 className="org-titulo-secao">Próximos Eventos</h1>

            <div className="org-lista-eventos">
              {eventos.map((evento) => (
                <article className="org-evento" key={evento.titulo}>
                  <h2>{evento.titulo}</h2>

                  <p>
                    <CalendarCheck2 className="org-icone-evento" />
                    {evento.data}
                  </p>

                  <p>
                    <Clock className="org-icone-evento" />
                    {evento.horario}
                  </p>

                  <p>
                    <MapPin className="org-icone-evento" />
                    {evento.local}
                  </p>

                  <a href="#" className="org-link-detalhes">
                    Mais detalhes
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <aside className="org-card-perfil">
          <div className="org-capa-perfil">
            <img
              className="org-icone-capa"
              src={usuarios.fotoFundo}
              alt="Capa do perfil"
            />
          </div>

          <div className="org-conteudo-perfil">
            <div className="org-identificacao-perfil">
              <div className="org-avatar-perfil">
                {usuarios.fotoPerfil ? (
                  <img
                    className="org-icone-usuario"
                    src={usuarios.fotoPerfil}
                    alt="Foto de perfil"
                  />
                ) : (
                  <UserRound className="org-icone-usuario-padrao" />
                )}
              </div>

              <div className="org-dados-usuario">
                <h2>{usuarios.nome}</h2>
                <p>{usuarios.cargo}</p>
              </div>
            </div>

            <section className="org-secao-descricao">
              <h3>Descrição</h3>

              <div className="org-campo-descricao">
                <p
                  className={`org-texto-descricao${
                    descricaoAberta ? " org-aberto" : ""
                  }`}
                >
                  {perfil.descricao || "Nenhuma descrição adicionada ainda."}
                </p>

                {perfil.descricao.length > 140 && (
                  <button
                    type="button"
                    className="org-ver-mais"
                    onClick={() => setDescricaoAberta((v) => !v)}
                  >
                    {descricaoAberta ? "Ver menos" : "Ver mais"}
                  </button>
                )}
              </div>
            </section>

            <section className="org-secao-participados">
              <h3>Eventos participados</h3>

              <div className="org-imagens-eventos">
                {eventosMostra.length === 0 ? (
                  <p>Nenhum evento em destaque.</p>
                ) : (
                  eventosMostra.map((evento) => (
                    <img
                      className="org-imagem-evento"
                      key={evento.titulo}
                      src={evento.imagem}
                      alt={evento.titulo}
                      title={evento.titulo}
                    />
                  ))
                )}
              </div>
            </section>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default PerfilOrg;