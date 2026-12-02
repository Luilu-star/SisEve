import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  ChevronDown,
  MapPin,
  ImagePlus,
  X,
  Trash2,
  UserRound,
  Users,
  Wrench,
  Camera,
  Mic,
  ClipboardList,
  Eye,
} from "lucide-react";

import HeaderOrg from "../../components/Headers/HeaderOrg";
import "../../styles/Organizador/CriarEvento.css";

const TAMANHO_MAXIMO = 2 * 1024 * 1024; // 2 MB

// Ícones que o usuário pode escolher para cada ação
const icones = [
  { id: "usuario", Icone: UserRound },
  { id: "grupo", Icone: Users },
  { id: "ferramenta", Icone: Wrench },
  { id: "camera", Icone: Camera },
  { id: "microfone", Icone: Mic },
  { id: "lista", Icone: ClipboardList },
  { id: "olho", Icone: Eye },
];

function pegarIcone(id: string) {
  const achado = icones.find((i) => i.id === id);
  return achado ? achado.Icone : UserRound;
}

type Acao = {
  id: number;
  nome: string;
  desc: string;
  capacidade: number;
  icone: string;
};

const ACAO_VAZIA = { nome: "", desc: "", capacidade: "20", icone: "usuario" };

export default function CriarEvento() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    inicio: "",
    fim: "",
    data: "",
    local: "",
    vagas: "20",
  });

  // Imagem do evento (preview em base64)
  const [imagem, setImagem] = useState<string | null>(null);
  const [erroImagem, setErroImagem] = useState("");

  // Começa vazia: só aparecem as ações que o usuário adicionar pelo "+"
  const [acoes, setAcoes] = useState<Acao[]>([]);
  const [listaAberta, setListaAberta] = useState(false);

  const [modalAberto, setModalAberto] = useState(false);
  const [novaAcao, setNovaAcao] = useState(ACAO_VAZIA);

  function alterarCampo(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function trocarImagem(e: React.ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;

    const formatosAceitos = ["image/jpeg", "image/png", "image/webp"];

    if (!formatosAceitos.includes(arquivo.type)) {
      setErroImagem("Use uma imagem JPG, PNG ou WEBP.");
      e.target.value = "";
      return;
    }

    if (arquivo.size > TAMANHO_MAXIMO) {
      setErroImagem("A imagem deve ter no máximo 2 MB.");
      e.target.value = "";
      return;
    }

    const leitor = new FileReader();
    leitor.onloadend = () => {
      setImagem(leitor.result as string);
      setErroImagem("");
    };
    leitor.readAsDataURL(arquivo);

    // permite escolher o mesmo arquivo de novo depois
    e.target.value = "";
  }

  function removerImagem() {
    setImagem(null);
    setErroImagem("");
  }

  function fecharModal() {
    setModalAberto(false);
    setNovaAcao(ACAO_VAZIA);
  }

  function salvarAcao() {
    if (!novaAcao.nome.trim()) return;

    setAcoes([
      ...acoes,
      {
        id: Date.now(),
        nome: novaAcao.nome.trim(),
        desc: novaAcao.desc,
        capacidade: Number(novaAcao.capacidade) || 0,
        icone: novaAcao.icone,
      },
    ]);
    setListaAberta(true);
    fecharModal();
  }

  function removerAcao(id: number) {
    const restantes = acoes.filter((a) => a.id !== id);
    setAcoes(restantes);
    if (restantes.length === 0) setListaAberta(false);
  }

  function cadastrar() {
    // Depois: enviar { ...form, imagem, acoes } para o backend
    console.log({ ...form, imagem, acoes });
    navigate("/principal");
  }

  return (
    <div className="ce-page">
      <HeaderOrg />

      <main className="ce-main">
        {/* ===== COLUNA ESQUERDA ===== */}
        <section className="ce-form">
          <div className="ce-campo">
            <label htmlFor="nome">Nome do evento</label>
            <input
              id="nome"
              name="nome"
              type="text"
              placeholder="Setembro Amarelo"
              value={form.nome}
              onChange={alterarCampo}
            />
          </div>

          <div className="ce-campo">
            <label htmlFor="descricao">Descrição</label>
            <textarea
              id="descricao"
              name="descricao"
              placeholder="Descreva seu evento... (Atalho para adicionar tags ao seu evento)."
              value={form.descricao}
              onChange={alterarCampo}
            />
          </div>

          <div className="ce-linha-campos">
            <div className="ce-campo">
              <label>Horário</label>
              <div className="ce-horario">
                <input
                  name="inicio"
                  type="time"
                  aria-label="Horário de início"
                  value={form.inicio}
                  onChange={alterarCampo}
                />
                <span>–</span>
                <input
                  name="fim"
                  type="time"
                  aria-label="Horário de término"
                  value={form.fim}
                  onChange={alterarCampo}
                />
              </div>
            </div>

            <div className="ce-campo">
              <label htmlFor="data">Data</label>
              <input
                id="data"
                name="data"
                type="date"
                value={form.data}
                onChange={alterarCampo}
              />
            </div>
          </div>

          <div className="ce-campo ce-campo-local">
            <label htmlFor="local">Local</label>
            <div className="ce-input-icone">
              <MapPin size={18} />
              <input
                id="local"
                name="local"
                type="text"
                placeholder="IFCE"
                value={form.local}
                onChange={alterarCampo}
              />
            </div>
          </div>
        </section>

        {/* ===== COLUNA DIREITA ===== */}
        <section className="ce-lado">
          <div>
            <div className="ce-imagem-box">
              {imagem ? (
                <>
                  <img src={imagem} alt="Imagem do evento" />

                  <button
                    type="button"
                    className="ce-remover-imagem"
                    aria-label="Remover imagem"
                    onClick={removerImagem}
                  >
                    <X size={16} />
                  </button>

                  <label htmlFor="arquivo-imagem" className="ce-trocar-imagem">
                    <ImagePlus size={18} /> Trocar imagem
                  </label>
                </>
              ) : (
                <label htmlFor="arquivo-imagem" className="ce-imagem-vazia">
                  <ImagePlus size={40} strokeWidth={1.5} />
                  <strong>Carregar imagem do evento</strong>
                  <span>JPG, PNG ou WEBP. Tamanho máximo: 2MB</span>
                </label>
              )}

              <input
                id="arquivo-imagem"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={trocarImagem}
                hidden
              />
            </div>

            {erroImagem && <p className="ce-erro">{erroImagem}</p>}
          </div>

          <div className="ce-linha-vagas">
            <div className="ce-campo ce-campo-vagas">
              <label htmlFor="vagas">Vagas</label>
              <input
                id="vagas"
                name="vagas"
                type="number"
                min="0"
                value={form.vagas}
                onChange={alterarCampo}
              />
            </div>

            <div className="ce-acoes">
              <div className="ce-acoes-topo">
                <button
                  type="button"
                  className="ce-acoes-titulo"
                  onClick={() => setListaAberta(!listaAberta)}
                  aria-expanded={listaAberta}
                >
                  Ações do evento
                  {acoes.length > 0 && (
                    <ChevronDown
                      size={16}
                      className={listaAberta ? "ce-seta aberta" : "ce-seta"}
                    />
                  )}
                </button>

                <button
                  type="button"
                  className="ce-mais"
                  aria-label="Adicionar ação"
                  onClick={() => setModalAberto(true)}
                >
                  <Plus size={18} />
                </button>
              </div>

              {listaAberta && acoes.length > 0 && (
                <ul className="ce-acoes-lista">
                  {acoes.map((a) => {
                    const Icone = pegarIcone(a.icone);
                    return (
                      <li key={a.id}>
                        <Icone size={18} />
                        <div>
                          <strong>{a.nome}</strong>
                          <span>Capacidade: {a.capacidade}</span>
                        </div>
                        <button
                          type="button"
                          className="ce-acao-remover"
                          aria-label={`Remover ${a.nome}`}
                          onClick={() => removerAcao(a.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          <div className="ce-botoes">
            <button
              type="button"
              className="ce-btn ce-btn-perigo"
              onClick={() => navigate("/principal")}
            >
              Cancelar
            </button>
            <button type="button" className="ce-btn" onClick={cadastrar}>
              Cadastrar
            </button>
          </div>
        </section>
      </main>

      {/* ===== POPUP: ADICIONAR AÇÃO ===== */}
      {modalAberto && (
        <div className="ce-overlay" onClick={fecharModal}>
          <div
            className="ce-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ce-modal-titulo"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="ce-modal-titulo">Adicionar ação do evento</h2>

            <div className="ce-campo">
              <label htmlFor="acao-nome">Nome do cargo</label>
              <input
                id="acao-nome"
                type="text"
                placeholder="Espectador"
                value={novaAcao.nome}
                onChange={(e) => setNovaAcao({ ...novaAcao, nome: e.target.value })}
              />
            </div>

            <div className="ce-campo">
              <label htmlFor="acao-desc">Descrição</label>
              <textarea
                id="acao-desc"
                placeholder="Descreva seu evento... (Atalho para adicionar tags ao seu evento)."
                value={novaAcao.desc}
                onChange={(e) => setNovaAcao({ ...novaAcao, desc: e.target.value })}
              />
            </div>

            <div className="ce-modal-linha">
              <div className="ce-campo">
                <label>Ícone</label>
                <div className="ce-icones">
                  {icones.map(({ id, Icone }) => (
                    <button
                      key={id}
                      type="button"
                      className="ce-icone"
                      aria-pressed={novaAcao.icone === id}
                      aria-label={`Ícone ${id}`}
                      onClick={() => setNovaAcao({ ...novaAcao, icone: id })}
                    >
                      <Icone size={20} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="ce-campo ce-campo-capacidade">
                <label htmlFor="acao-cap">Capacidade máxima</label>
                <input
                  id="acao-cap"
                  type="number"
                  min="0"
                  value={novaAcao.capacidade}
                  onChange={(e) =>
                    setNovaAcao({ ...novaAcao, capacidade: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="ce-modal-botoes">
              <button type="button" className="ce-btn ce-btn-perigo" onClick={fecharModal}>
                Cancelar
              </button>
              <button
                type="button"
                className="ce-btn"
                disabled={!novaAcao.nome.trim()}
                onClick={salvarAcao}
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}