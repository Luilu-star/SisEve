
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  User,
  FileText,
  Camera,
  UserRound,
  CircleMinus,
  Plus,
  TriangleAlert,
  CirclePause,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import HeaderEdits, {
  type Aba,
} from "../../components/Headers/HeaderEdits";

import ModalNotificacoes from "../../components/ModalEdit/ModalNotificacoes";
import ModalSeguranca from "../../components/ModalEdit/ModalSeguranca";
import ModalIdioma from "../../components/ModalEdit/ModalIdioma";
import ModalAjuda from "../../components/ModalEdit/ModalAjuda";
import ModalConfirmacao from "../../components/ModalEdit/ModalConfirmacao";

import imagemEvento from "../../assets/Evento_2.png";

import "../../styles/Usuario/Configuracoes.css";
import "../../styles/ModalConfirmacao.css";

const TAMANHO_MAXIMO = 2 * 1024 * 1024;
const LIMITE_EVENTOS = 2;

type PerfilDados = {
  nome: string;
  email: string;
  matricula: string;
  tipo: string;
  descricao: string;
};

type EventoMostra = {
  titulo: string;
  imagem: string;
};

const CHAVE_PERFIL = "dadosPerfil";
const CHAVE_EVENTOS = "eventosMostra";

const PERFIL_VAZIO: PerfilDados = {
  nome: "",
  email: "",
  matricula: "",
  tipo: "",
  descricao: "",
};

const EVENTO_PADRAO: EventoMostra = {
  titulo: "Desafios e Perspectivas na Educação",
  imagem: imagemEvento,
};

/* ===== CARREGAR DADOS ===== */

function lerPerfil(): PerfilDados {
  try {
    const dados = localStorage.getItem(CHAVE_PERFIL);
    return dados
      ? { ...PERFIL_VAZIO, ...JSON.parse(dados) }
      : { ...PERFIL_VAZIO };
  } catch {
    return { ...PERFIL_VAZIO };
  }
}

function lerEventos(): EventoMostra[] {
  try {
    const dados = localStorage.getItem(CHAVE_EVENTOS);

    if (!dados) return [EVENTO_PADRAO];

    const eventos = JSON.parse(dados);

    return Array.isArray(eventos)
      ? eventos.slice(0, LIMITE_EVENTOS)
      : [EVENTO_PADRAO];
  } catch {
    return [EVENTO_PADRAO];
  }
}

/* ===== EVENTOS DISPONÍVEIS ===== */
/* Exemplos temporários até a integração com o backend. */

const EVENTOS_DISPONIVEIS: EventoMostra[] = [
  {
    titulo: "Tecnologia e Inovação na Educação",
    imagem: imagemEvento,
  },
  {
    titulo: "Semana de Ciência e Tecnologia",
    imagem: imagemEvento,
  },
  {
    titulo: "Gestão e Inovação no Ensino Superior",
    imagem: imagemEvento,
  },
  {
    titulo: "Metodologias Ativas de Aprendizagem",
    imagem: imagemEvento,
  },
  {
    titulo: "Sustentabilidade e Meio Ambiente",
    imagem: imagemEvento,
  },
  {
    titulo: "Inclusão e Acessibilidade",
    imagem: imagemEvento,
  },
  {
    titulo: "Pesquisa Científica e Tecnologia",
    imagem: imagemEvento,
  },
  {
    titulo: "Educação Digital",
    imagem: imagemEvento,
  },
];

function EditPerfil() {
  const navigate = useNavigate();

  /* ===== ESTADOS ===== */

  const [foto, setFoto] = useState<string | null>(
    () => localStorage.getItem("fotoPerfil")
  );

  const [dados, setDados] = useState<PerfilDados>(lerPerfil);

  const [eventos, setEventos] = useState<EventoMostra[]>(lerEventos);

  const [aba, setAba] = useState<Aba>("perfil");

  const [popupConta, setPopupConta] = useState<
    "deletar" | "suspender" | null
  >(null);

  const [popupEventos, setPopupEventos] = useState(false);

  const [eventosSelecionados, setEventosSelecionados] = useState<string[]>([]);

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  /* ===== EVENTOS ===== */

  const vagasDisponiveis = Math.max(
    0,
    LIMITE_EVENTOS - eventos.length
  );

  const eventosDisponiveis = EVENTOS_DISPONIVEIS.filter(
    (evento) =>
      !eventos.some((item) => item.titulo === evento.titulo)
  );

  function removerEvento(titulo: string) {
    setEventos((anterior) =>
      anterior.filter((evento) => evento.titulo !== titulo)
    );
    setSucesso("");
  }

  function fecharPopupEventos() {
    setPopupEventos(false);
    setEventosSelecionados([]);
  }

  function abrirPopupEventos() {
    if (vagasDisponiveis === 0) return;

    setEventosSelecionados([]);
    setPopupEventos(true);
  }

  function selecionarEvento(titulo: string) {
    setEventosSelecionados((anterior) => {
      if (anterior.includes(titulo)) {
        return anterior.filter((item) => item !== titulo);
      }

      if (anterior.length >= vagasDisponiveis) {
        return anterior;
      }

      return [...anterior, titulo];
    });
  }

  function adicionarEventos() {
    const novosEventos = eventosDisponiveis
      .filter((evento) =>
        eventosSelecionados.includes(evento.titulo)
      )
      .slice(0, vagasDisponiveis);

    if (!novosEventos.length) return;

    setEventos((anterior) =>
      [...anterior, ...novosEventos].slice(0, LIMITE_EVENTOS)
    );

    fecharPopupEventos();
    setSucesso("");
  }

  /* ===== ALTERAR DADOS ===== */

  function alterarCampo(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { id, value } = e.target;

    setDados((anterior) => ({
      ...anterior,
      [id]: value,
    }));

    setSucesso("");
  }

  /* ===== ALTERAR FOTO ===== */

  function trocarFoto(e: ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];

    if (!arquivo) return;

    if (arquivo.size > TAMANHO_MAXIMO) {
      setErro("A imagem deve ter no máximo 2 MB.");
      setSucesso("");
      e.target.value = "";
      return;
    }

    const leitor = new FileReader();

    leitor.onloadend = () => {
      setFoto(leitor.result as string);
      setErro("");
      setSucesso("");
    };

    leitor.readAsDataURL(arquivo);
    e.target.value = "";
  }

  /* ===== SALVAR ALTERAÇÕES ===== */

  function salvar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      if (foto) {
        localStorage.setItem("fotoPerfil", foto);
      } else {
        localStorage.removeItem("fotoPerfil");
      }

      localStorage.setItem(CHAVE_PERFIL, JSON.stringify(dados));

      localStorage.setItem(
        CHAVE_EVENTOS,
        JSON.stringify(eventos.slice(0, LIMITE_EVENTOS))
      );

      setErro("");
      setSucesso("Alterações salvas com sucesso!");
    } catch {
      setErro(
        "Não foi possível salvar. Tente utilizar uma imagem menor."
      );
      setSucesso("");
    }
  }

  /* ===== CANCELAR ALTERAÇÕES ===== */

  function cancelar() {
    setFoto(localStorage.getItem("fotoPerfil"));
    setDados(lerPerfil());
    setEventos(lerEventos());

    setErro("");
    setSucesso("");
    fecharPopupEventos();
  }

  /* ===== DELETAR PERFIL ===== */

  function deletarPerfil() {
    localStorage.removeItem("fotoPerfil");
    localStorage.removeItem(CHAVE_PERFIL);
    localStorage.removeItem(CHAVE_EVENTOS);

    setPopupConta(null);
    navigate("/");
  }

  /* ===== SUSPENDER PERFIL ===== */

  function suspenderPerfil() {
    localStorage.setItem("perfilSuspenso", "true");

    setPopupConta(null);
    navigate("/");
  }

  return (
    <div className="edit-page">

      <HeaderEdits
        abaAtiva={aba}
        aoSelecionarAba={setAba}
      />

      <main className="edit-main">
        <div className="edit-grid">

          {/* ===== DADOS PESSOAIS ===== */}

          <section className="edit-dados">
            <h2 className="edit-titulo-secao">
              <User />
              Dados Pessoais
            </h2>

            <form
              id="form-perfil"
              className="edit-dados-form"
              onSubmit={salvar}
            >
              <div className="edit-campo">
                <label htmlFor="nome">Nome completo</label>
                <input
                  type="text"
                  id="nome"
                  value={dados.nome}
                  onChange={alterarCampo}
                />
              </div>

              <div className="edit-campo">
                <label htmlFor="email">E-mail</label>
                <input
                  type="text"
                  id="email"
                  value={dados.email}
                  disabled
                />
              </div>

              <div className="edit-campo">
                <label htmlFor="matricula">Matrícula/SIAPE</label>
                <input
                  type="text"
                  id="matricula"
                  value={dados.matricula}
                  disabled
                />
              </div>

              <div className="edit-campo">
                <label htmlFor="tipo">Tipo de usuário</label>
                <input
                  type="text"
                  id="tipo"
                  value={dados.tipo}
                  disabled
                />
              </div>
            </form>
          </section>

          {/* ===== INFORMAÇÕES ADICIONAIS ===== */}

          <section className="edit-descricao">
            <h2 className="edit-titulo-secao">
              <FileText />
              Informações adicionais
            </h2>

            <div className="edit-campo edit-campo-descricao">
              <label htmlFor="descricao">Descrição</label>
              <textarea
                id="descricao"
                form="form-perfil"
                value={dados.descricao}
                onChange={alterarCampo}
              />
            </div>

            {/* ===== BOTÕES ===== */}

            <div className="edit-botoes">
              <button
                type="button"
                className="botao-cancelar"
                onClick={cancelar}
              >
                Cancelar
              </button>

              <button
                type="submit"
                form="form-perfil"
                className="botao-salvar"
              >
                Salvar alterações
              </button>

              <div className="edit-botoes-perigo">
                <button
                  type="button"
                  className="botao-suspender"
                  onClick={() => setPopupConta("suspender")}
                >
                  Suspender perfil
                </button>

                <button
                  type="button"
                  className="botao-deletar"
                  onClick={() => setPopupConta("deletar")}
                >
                  Deletar perfil
                </button>
              </div>
            </div>

            {sucesso && (
              <p className="sucesso-foto">{sucesso}</p>
            )}
          </section>

          {/* ===== COLUNA DIREITA ===== */}

          <aside className="edit-lateral">

            {/* FOTO */}

            <div className="edit-foto">
              <div className="edit-foto-circulo">
                {foto ? (
                  <img src={foto} alt="Foto de perfil" />
                ) : (
                  <UserRound />
                )}
              </div>

              <label
                htmlFor="arquivo-foto"
                className="botao-alterar-foto"
              >
                <Camera />
                Alterar foto
              </label>

              <input
                id="arquivo-foto"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={trocarFoto}
                hidden
              />

              <p className="edit-foto-info">
                Formatos aceitos: JPG, PNG ou WEBP.
                <br />
                Tamanho máximo: 2MB
              </p>

              {erro && (
                <p className="erro-foto">{erro}</p>
              )}
            </div>

            {/* EVENTOS A MOSTRA */}

            <div className="edit-eventos">
              <h3>Eventos a mostra</h3>

              {eventos.map((evento) => (
                <div className="edit-evento" key={evento.titulo}>
                  <img
                    className="edit-evento-imagem"
                    src={evento.imagem}
                    alt={evento.titulo}
                  />

                  <div className="edit-evento-info">
                    <span className="edit-evento-titulo">
                      {evento.titulo}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="botao-remover"
                    aria-label={`Remover ${evento.titulo}`}
                    onClick={() => removerEvento(evento.titulo)}
                  >
                    <CircleMinus />
                  </button>
                </div>
              ))}

              <div className="edit-evento">
                <button
                  type="button"
                  className="edit-evento-add"
                  aria-label="Adicionar evento"
                  onClick={abrirPopupEventos}
                  disabled={vagasDisponiveis === 0}
                  title={
                    vagasDisponiveis === 0
                      ? "Limite de 2 eventos atingido"
                      : "Adicionar evento"
                  }
                >
                  <Plus />
                </button>

                <span className="edit-evento-titulo">
                  {vagasDisponiveis === 0
                    ? "Limite de eventos atingido"
                    : "Adicione um novo evento ao perfil"}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* ===== POPUP ADICIONAR EVENTOS ===== */}

      {popupEventos && (
        <div
          className="popup-eventos-fundo"
          onClick={fecharPopupEventos}
        >
          <div
            className="popup-eventos"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CABEÇALHO */}

            <div className="popup-eventos-cabecalho">
              <div>
                <h2>Adicionar eventos</h2>
                <p>
                  Escolha os eventos que deseja mostrar no seu perfil.
                  Você pode exibir no máximo 2 eventos.
                </p>
              </div>

              <button
                type="button"
                className="popup-eventos-fechar"
                onClick={fecharPopupEventos}
                aria-label="Fechar popup"
              >
                <X />
              </button>
            </div>

            {/* CONTEÚDO */}

            <div className="popup-eventos-conteudo">
              <div className="popup-eventos-status">
                <span>
                  {eventos.length + eventosSelecionados.length}
                  {" de 2 eventos selecionados"}
                </span>
              </div>

              <span className="popup-eventos-legenda">
                Eventos disponíveis
              </span>

              <div className="popup-eventos-lista">
                {[...eventos, ...eventosDisponiveis].map((evento) => {
                  const jaAdicionado = eventos.some(
                    (item) => item.titulo === evento.titulo
                  );

                  const selecionado =
                    jaAdicionado ||
                    eventosSelecionados.includes(evento.titulo);

                  const bloqueado =
                    !jaAdicionado &&
                    !selecionado &&
                    eventosSelecionados.length >= vagasDisponiveis;

                  return (
                    <label
                      key={evento.titulo}
                      className={`popup-evento-item ${
                        selecionado ? "selecionado" : ""
                      } ${
                        jaAdicionado ? "evento-adicionado" : ""
                      }`}
                    >
                      <img
                        src={evento.imagem}
                        alt={evento.titulo}
                      />

                      <div className="popup-evento-textos">
                        <span className="popup-evento-nome">
                          {evento.titulo}
                        </span>

                        <small>
                          {jaAdicionado
                            ? "Já adicionado ao perfil"
                            : "Disponível para adicionar"}
                        </small>
                      </div>

                      <input
                        type="checkbox"
                        checked={selecionado}
                        disabled={jaAdicionado || bloqueado}
                        onChange={() =>
                          selecionarEvento(evento.titulo)
                        }
                      />
                    </label>
                  );
                })}
              </div>

              <p className="popup-eventos-aviso">
                Você ainda pode adicionar {vagasDisponiveis}{" "}
                {vagasDisponiveis === 1 ? "evento" : "eventos"} ao perfil.
              </p>
            </div>

            {/* RODAPÉ */}

            <div className="popup-eventos-rodape">
              <button
                type="button"
                className="popup-eventos-cancelar"
                onClick={fecharPopupEventos}
              >
                Cancelar
              </button>

              <button
                type="button"
                className="popup-eventos-adicionar"
                onClick={adicionarEventos}
                disabled={eventosSelecionados.length === 0}
              >
                {eventosSelecionados.length > 0
                  ? `Adicionar eventos (${eventosSelecionados.length})`
                  : "Selecione um evento"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== MODAIS DO MENU ===== */}

      {aba === "notificacoes" && (
        <ModalNotificacoes onFechar={() => setAba("perfil")} />
      )}

      {aba === "seguranca" && (
        <ModalSeguranca onFechar={() => setAba("perfil")} />
      )}

      {aba === "idioma" && (
        <ModalIdioma onFechar={() => setAba("perfil")} />
      )}

      {aba === "ajuda" && (
        <ModalAjuda onFechar={() => setAba("perfil")} />
      )}

      {/* ===== MODAL DELETAR PERFIL ===== */}

      {popupConta === "deletar" && (
        <ModalConfirmacao
          icone={<TriangleAlert />}
          titulo="Deseja deletar o perfil?"
          subtitulo="Esta ação é permanente."
          texto="Ao deletar seu perfil, todos os seus dados, inscrições e certificados serão removidos e não poderão ser recuperados."
          textoConfirmar="Deletar perfil"
          onConfirmar={deletarPerfil}
          onFechar={() => setPopupConta(null)}
        />
      )}

      {/* ===== MODAL SUSPENDER PERFIL ===== */}

      {popupConta === "suspender" && (
        <ModalConfirmacao
          icone={<CirclePause />}
          titulo="Suspender conta?"
          texto="Sua conta ficará inativa e você deixará de aparecer nos eventos. Você poderá reativá-la fazendo login novamente."
          textoConfirmar="Suspender"
          onConfirmar={suspenderPerfil}
          onFechar={() => setPopupConta(null)}
        />
      )}
    </div>
  );
}

export default EditPerfil;
