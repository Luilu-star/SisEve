import { useState } from "react";
import { User, FileText, Camera, UserRound, CircleMinus, Plus } from "lucide-react";

import HeaderEdits, { type Aba } from "../components/Headers/HeaderEdits";
import ModalNotificacoes from "../components/ModalEdit/ModalNotificacoes";
import ModalSeguranca from "../components/ModalEdit/ModalSeguranca";
import ModalIdioma from "../components/ModalEdit/ModalIdioma";
import ModalAjuda from "../components/ModalEdit/ModalAjuda";
import imagemEvento from "../assets/Evento_2.png";
import "../styles/Configuracoes.css";

const TAMANHO_MAXIMO = 2 * 1024 * 1024; // 2 MB

type PerfilDados = {
  nome: string;
  email: string;
  matricula: string;
  tipo: string;
  descricao: string;
};

const CHAVE_PERFIL = "dadosPerfil";

const PERFIL_VAZIO: PerfilDados = {
  nome: "",
  email: "",
  matricula: "",
  tipo: "",
  descricao: "",
};

function lerPerfil(): PerfilDados {
  try {
    const bruto = localStorage.getItem(CHAVE_PERFIL);
    return bruto ? { ...PERFIL_VAZIO, ...JSON.parse(bruto) } : PERFIL_VAZIO;
  } catch {
    return PERFIL_VAZIO;
  }
}

type EventoMostra = {
  titulo: string;
  imagem: string;
};

const CHAVE_EVENTOS = "eventosMostra";

const EVENTO_PADRAO: EventoMostra = {
  titulo: "Desafios e Perspectivas na Educação",
  imagem: imagemEvento,
};

function lerEventos(): EventoMostra[] {
  try {
    const bruto = localStorage.getItem(CHAVE_EVENTOS);
    // Nunca salvou: usa o evento padrão. Salvou lista vazia: respeita o vazio.
    return bruto ? JSON.parse(bruto) : [EVENTO_PADRAO];
  } catch {
    return [EVENTO_PADRAO];
  }
}

function EditPerfil() {
  // Foto que está de fato salva (lida só uma vez, na montagem)
  const [fotoSalva, setFotoSalva] = useState<string | null>(() =>
    localStorage.getItem("fotoPerfil")
  );

  // Rascunho: o que aparece nesta tela até o usuário clicar em Salvar
  const [foto, setFoto] = useState<string | null>(fotoSalva);

  // Dados pessoais: salvos e rascunho
  const [dadosSalvos, setDadosSalvos] = useState<PerfilDados>(lerPerfil);
  const [dados, setDados] = useState<PerfilDados>(dadosSalvos);

  // Aba do menu lateral; "perfil" = nenhum popup aberto
  const [aba, setAba] = useState<Aba>("perfil");

  const [erro, setErro] = useState<string>("");
  const [sucesso, setSucesso] = useState<string>("");

  // Eventos a mostra: salvos e rascunho
  const [eventosSalvos, setEventosSalvos] = useState<EventoMostra[]>(lerEventos);
  const [eventos, setEventos] = useState<EventoMostra[]>(eventosSalvos);

  function removerEvento(titulo: string) {
    setEventos((anterior) => anterior.filter((ev) => ev.titulo !== titulo));
    setSucesso("");
  }

  function alterarCampo(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { id, value } = e.target;
    setDados((anterior) => ({ ...anterior, [id]: value }));
    setSucesso("");
  }

  function trocarFoto(e: React.ChangeEvent<HTMLInputElement>) {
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
      // Só atualiza o preview. NÃO grava no localStorage aqui.
      setFoto(leitor.result as string);
      setErro("");
      setSucesso("");
    };
    leitor.readAsDataURL(arquivo);

    // Permite escolher o mesmo arquivo de novo depois
    e.target.value = "";
  }

  function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      // A foto vem primeiro porque é ela que pode estourar o limite do localStorage
      if (foto) {
        localStorage.setItem("fotoPerfil", foto);
      } else {
        localStorage.removeItem("fotoPerfil");
      }
      localStorage.setItem(CHAVE_PERFIL, JSON.stringify(dados));
      localStorage.setItem(CHAVE_EVENTOS, JSON.stringify(eventos));

      setFotoSalva(foto);
      setDadosSalvos(dados);
      setEventosSalvos(eventos);
      setErro("");
      setSucesso("Alterações salvas com sucesso!");
      // Se usar react-router: navigate("/perfil");
    } catch {
      setErro("Não foi possível salvar. Tente uma imagem menor.");
      setSucesso("");
    }
  }

  function cancelar() {
    setFoto(fotoSalva); // descarta o rascunho e volta para a foto salva
    setDados(dadosSalvos); // descarta o rascunho dos campos
    setEventos(eventosSalvos); // restaura os eventos removidos
    setErro("");
    setSucesso("");
    // Se usar react-router: navigate(-1);
  }

  return (
    <div className="edit-page">
      <HeaderEdits abaAtiva={aba} aoSelecionarAba={setAba} />

      <main className="edit-main">
        <div className="edit-grid">
          {/* ===== COLUNA ESQUERDA ===== */}
          <section className="edit-dados">
            <h2 className="edit-titulo-secao">
              <User /> Dados Pessoais
            </h2>

            <form id="form-perfil" className="edit-dados-form" onSubmit={salvar}>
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
                  onChange={alterarCampo}
                />
              </div>

              <div className="edit-campo">
                <label htmlFor="matricula">Matrícula/SIAPE</label>
                <input
                  type="text"
                  id="matricula"
                  value={dados.matricula}
                  onChange={alterarCampo}
                />
              </div>

              <div className="edit-campo">
                <label htmlFor="tipo">Tipo de usuário</label>
                <input
                  type="text"
                  id="tipo"
                  value={dados.tipo}
                  onChange={alterarCampo}
                />
              </div>
            </form>
          </section>

          <section className="edit-descricao">
            <h2 className="edit-titulo-secao">
              <FileText /> Informações adicionais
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

            <div className="edit-botoes">
              <button
                type="button"
                className="botao-cancelar"
                onClick={cancelar}
              >
                Cancelar
              </button>
              <button type="submit" form="form-perfil" className="botao-salvar">
                Salvar alterações
              </button>
            </div>

            {sucesso && <p className="sucesso-foto">{sucesso}</p>}
          </section>

          {/* ===== COLUNA DIREITA ===== */}
          <aside className="edit-lateral">
            <div className="edit-foto">
              <div className="edit-foto-circulo">
                {foto ? <img src={foto} alt="Foto de perfil" /> : <UserRound />}
              </div>

              <label htmlFor="arquivo-foto" className="botao-alterar-foto">
                <Camera /> Alterar foto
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

              {erro && <p className="erro-foto">{erro}</p>}
            </div>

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
                    <span className="edit-evento-titulo">{evento.titulo}</span>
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
                >
                  <Plus />
                </button>
                <span className="edit-evento-titulo">
                  Adicione um novo evento ao perfil
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* POPUPS DO MENU LATERAL */}
      {aba === "notificacoes" && (
        <ModalNotificacoes onFechar={() => setAba("perfil")} />
      )}
      {aba === "seguranca" && (
        <ModalSeguranca onFechar={() => setAba("perfil")} />
      )}
      {aba === "idioma" && <ModalIdioma onFechar={() => setAba("perfil")} />}
      {aba === "ajuda" && <ModalAjuda onFechar={() => setAba("perfil")} />}
    </div>
  );
}

export default EditPerfil;