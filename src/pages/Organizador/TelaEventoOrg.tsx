
import {
  useState,
  useRef,
  useLayoutEffect,
  type ChangeEvent,
  type KeyboardEvent,
  type TextareaHTMLAttributes,
} from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Clock,
  Calendar,
  MapPin,
  User,
  Info,
  ImagePlus,
  X,
} from "lucide-react";

import HeaderOrg from "../../components/Headers/HeaderOrg";
import "../../styles/Usuario/Telas.css";
import "../../styles/Organizador/TelaEventoEdicao.css";
import fundo from "../../assets/fundo.png";

type Evento = {
  id: string;
  titulo: string;
  tags: string[];
  descricao: string;
  horaInicio: string; // HH:MM
  horaFim: string; // HH:MM
  data: string; // AAAA-MM-DD
  local: string;
  organizador: string;
  vagas: number;
  imagem: string;
};

// Dados de exemplo (depois virão do backend: GET /eventos/:id)
const eventos: Evento[] = [
  {
    id: "1",
    titulo: "Tech MeetUp! – Hackaton voltado a causas ambientais.",
    tags: ["#Tecnologia", "#MeioAmbiente"],
    descricao:
      "O Tech MeetUp um evento focado no fomento da criatividade do público para causas diversas, e nessa edição do evento...Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus et tincidunt sem. Sed efficitur id nisl nec tempor. Suspendisse vestibulum nulla semper vehicula placerat. Sed suscipit a nisl eu hendrerit.",
    horaInicio: "13:00",
    horaFim: "18:00",
    data: "2026-02-12",
    local: "Laboratório 4",
    organizador: "Prof. Michael Lopes",
    vagas: 20,
    imagem: fundo,
  },
];

// " meio ambiente " -> "#meioambiente"
const normalizarTag = (texto: string) => {
  const limpo = texto.replace(/[#\s]/g, "");
  return limpo ? `#${limpo}` : "";
};

// Textarea que cresce conforme o texto, herdando a tipografia do elemento pai
function AutoTextarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [props.value]);

  return <textarea ref={ref} rows={1} {...props} />;
}

export default function TelaEventoOrg() {
  const { id } = useParams();
  const navigate = useNavigate();

  const original = eventos.find((e) => e.id === id);

  const [salvo, setSalvo] = useState<Evento | null>(original ?? null);
  const [form, setForm] = useState<Evento | null>(original ?? null);
  const [novaTag, setNovaTag] = useState("");
  const [mensagem, setMensagem] = useState("");

  if (!form || !salvo) {
    return (
      <div className="evento-page">
        <HeaderOrg />
        <p className="ev-vazio">Evento não encontrado.</p>
      </div>
    );
  }

  function alterar<K extends keyof Evento>(campo: K, valor: Evento[K]) {
    setForm((f) => (f ? { ...f, [campo]: valor } : f));
    setMensagem("");
  }

  // Tags
  function adicionarTag() {
    const tag = normalizarTag(novaTag);
    setNovaTag("");
    if (!tag || !form || form.tags.includes(tag)) return;
    alterar("tags", [...form.tags, tag]);
  }

  function teclaTag(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      adicionarTag();
    } else if (e.key === "Backspace" && !novaTag && form && form.tags.length) {
      alterar("tags", form.tags.slice(0, -1));
    }
  }

  function removerTag(tag: string) {
    if (!form) return;
    alterar(
      "tags",
      form.tags.filter((t) => t !== tag)
    );
  }

  // Imagem
  function trocarImagem(e: ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    // Prévia local. No backend, envie o arquivo (FormData) e guarde a URL.
    alterar("imagem", URL.createObjectURL(arquivo));
  }

  // Inclui a tag que ainda está sendo digitada
  const tagPendente = normalizarTag(novaTag);

  const formFinal: Evento = {
    ...form,
    tags:
      tagPendente && !form.tags.includes(tagPendente)
        ? [...form.tags, tagPendente]
        : form.tags,
  };

  const alterado = JSON.stringify(formFinal) !== JSON.stringify(salvo);

  async function salvar() {
    // TODO: await fetch(`/api/eventos/${id}`, { method: "PUT", body: JSON.stringify(formFinal) })
    setForm(formFinal);
    setSalvo(formFinal);
    setNovaTag("");
    setMensagem("Alterações salvas.");
  }

  function descartar() {
    if (!salvo) return;
    setForm(salvo);
    setNovaTag("");
    setMensagem("");
  }

  return (
    <div className="evento-page">
      <HeaderOrg />

      <main className="ev-main">
        {/* COLUNA ESQUERDA */}
        <section className="ev-info">
          <h1>
            <AutoTextarea
              className="ev-edit"
              aria-label="Título do evento"
              value={form.titulo}
              onChange={(e) => alterar("titulo", e.target.value)}
            />
          </h1>

          <div className="ev-tags">
            {form.tags.map((t) => (
              <span key={t} className="ev-tag-edit">
                {t}
                <button
                  type="button"
                  aria-label={`Remover ${t}`}
                  onClick={() => removerTag(t)}
                >
                  <X size={14} strokeWidth={2.5} />
                </button>
              </span>
            ))}

            <input
              className="ev-tag-nova"
              aria-label="Adicionar tag"
              placeholder="+ tag"
              value={novaTag}
              onChange={(e) => setNovaTag(e.target.value)}
              onKeyDown={teclaTag}
              onBlur={adicionarTag}
            />
          </div>

          <p className="ev-desc">
            <AutoTextarea
              className="ev-edit"
              aria-label="Descrição do evento"
              value={form.descricao}
              onChange={(e) => alterar("descricao", e.target.value)}
            />
          </p>

          <div className="ev-dados">
            <div>
              <strong>
                Horário <Clock size={24} strokeWidth={2} />
              </strong>

              <span className="ev-par">
                <input
                  className="ev-edit"
                  type="time"
                  aria-label="Hora de início"
                  value={form.horaInicio}
                  onChange={(e) => alterar("horaInicio", e.target.value)}
                />
                –
                <input
                  className="ev-edit"
                  type="time"
                  aria-label="Hora de término"
                  value={form.horaFim}
                  onChange={(e) => alterar("horaFim", e.target.value)}
                />
              </span>
            </div>

            <div>
              <strong>
                Data <Calendar size={24} strokeWidth={2} />
              </strong>

              <input
                className="ev-edit"
                type="date"
                aria-label="Data"
                value={form.data}
                onChange={(e) => alterar("data", e.target.value)}
              />
            </div>

            <div className="ev-dados-local">
              <strong>
                Local <MapPin size={24} strokeWidth={2} />
              </strong>

              <input
                className="ev-edit"
                aria-label="Local"
                value={form.local}
                onChange={(e) => alterar("local", e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* LADO DIREITO */}
        <section className="ev-lado">
          <div className="ev-org">
            <div className="ev-avatar">
              <User size={24} />
            </div>

            <div className="ev-org-nome">
              <strong>{form.organizador}</strong>
              <span>Organizador do evento</span>
            </div>
          </div>

          <div className="ev-imagem-box">
            <img src={form.imagem} alt={form.titulo} />

            <label className="ev-trocar-imagem">
              <ImagePlus size={20} />
              Trocar imagem
              <input
                type="file"
                accept="image/*"
                onChange={trocarImagem}
                hidden
              />
            </label>
          </div>

          {/* VAGAS */}
          <div className="ev-linha">
            <label className="ev-vagas">
              <Info size={20} />

              <span className="ev-vagas-edit">
                <input
                  className="ev-edit ev-edit-vagas"
                  type="number"
                  min={0}
                  aria-label="Número de vagas"
                  value={form.vagas}
                  onChange={(e) => alterar("vagas", Number(e.target.value))}
                />
                vagas
                <br />
                disponíveis
              </span>
            </label>
          </div>

          {/* BOTÕES LADO A LADO */}
          <div className="ev-acoes-sec">
            <button
              className="ev-btn"
              disabled={!alterado}
              onClick={salvar}
            >
              Salvar alterações
            </button>

            <button
              type="button"
              disabled={!alterado}
              onClick={descartar}
            >
              Descartar alterações
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
            >
              Voltar
            </button>
          </div>

          {mensagem && (
            <p className="ev-mensagem" role="status">
              {mensagem}
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
