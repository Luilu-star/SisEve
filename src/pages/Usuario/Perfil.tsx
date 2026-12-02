
import { useState } from "react";
import "../../styles/Usuario/Principal.css";

import {
  FileText,
  FileCheck,
  CalendarCheck2,
  MapPin,
  Clock,
  Download,
  UserRound
} from "lucide-react";

import fundo from "../../assets/fundo.png";
import imagemEvento from "../../assets/Evento_2.png";
import HeaderPerfil from "../../components/Headers/HeaderPerfil";

type EventoMostra = {
  titulo: string;
  imagem: string;
};

const EVENTO_PADRAO: EventoMostra = {
  titulo: "Desafios e Perspectivas na Educação",
  imagem: imagemEvento,
};

function lerEventos(): EventoMostra[] {
  try {
    const bruto = localStorage.getItem("eventosMostra");
    return bruto ? JSON.parse(bruto) : [EVENTO_PADRAO];
  } catch {
    return [EVENTO_PADRAO];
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

function Perfil() {
  // Dados salvos em EditPerfil
  const [perfil] = useState<PerfilDados>(lerPerfil);

  // Eventos a mostra salvos em EditPerfil
  const [eventosMostra] = useState<EventoMostra[]>(lerEventos);

  const certificados = [
    "Certificado de Oficina de Robótica",
    "Certificado da Semana de Inclusão",
    "Certificado da Palestra sobre IA"
  ];

  // Recupera as fotos salvas em EditPerfil
  const [fotoFundo] = useState<string | null>(() =>
    localStorage.getItem("fotoFundo")
  );

  const [fotoPerfil] = useState<string | null>(() =>
    localStorage.getItem("fotoPerfil")
  );

  const usuarios = {
    nome: perfil.nome || "Nome não informado",
    cargo: perfil.tipo || "Tipo de usuário não informado",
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
    <div className="pagina-perfil">
      <HeaderPerfil />

      <main className="conteudo-principal">
        <section className="coluna-esquerda">
          <div className="card-certificados">
            <h1 className="titulo-secao">
              <FileText className="icone-titulo" />
              Meus Certificados
            </h1>

            <ul className="lista-certificados">
              {certificados.map((certificado) => (
                <li className="item-certificado" key={certificado}>
                  <FileCheck className="icone-certificado" />

                  <a href="#" className="link-certificado">
                    {certificado}
                  </a>

                  <button className="botao-download">
                    <Download className="icone-download" />
                    Baixar Certificado
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-eventos">
            <h1 className="titulo-secao">Próximos Eventos</h1>

            <div className="lista-eventos">
              {eventos.map((evento) => (
                <article className="evento" key={evento.titulo}>
                  <h2>{evento.titulo}</h2>

                  <p>
                    <CalendarCheck2 className="icone-evento" />
                    {evento.data}
                  </p>

                  <p>
                    <Clock className="icone-evento" />
                    {evento.horario}
                  </p>

                  <p>
                    <MapPin className="icone-evento" />
                    {evento.local}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <aside className="card-perfil">
          <div className="capa-perfil">
            <img
              className="icone-capa"
              src={usuarios.fotoFundo}
              alt="Capa do perfil"
            />
          </div>

          <div className="conteudo-perfil">
            <div className="identificacao-perfil">

              <div className="avatar-perfil">
                {usuarios.fotoPerfil ? (
                  <img
                    className="icone-usuario"
                    src={usuarios.fotoPerfil}
                    alt="Foto de perfil"
                  />
                ) : (
                  <UserRound className="icone-usuario-padrao" />
                )}
              </div>

              <div className="dados-usuario">
                <h2>{usuarios.nome}</h2>
                <p>{usuarios.cargo}</p>
              </div>
            </div>

            <section className="secao-descricao">
              <h3>Descrição</h3>

              <p className="campo-descricao">
                {perfil.descricao || "Nenhuma descrição adicionada ainda."}
              </p>
            </section>

            <section className="secao-participados">
              <h3>Eventos participados</h3>

              <div className="imagens-eventos">
                {eventosMostra.length === 0 ? (
                  <p>Nenhum evento em destaque.</p>
                ) : (
                  eventosMostra.map((evento) => (
                    <img
                      className="imagem-evento"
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

export default Perfil;
