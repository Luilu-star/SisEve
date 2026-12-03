import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

import HeaderOrg from "../../components/Headers/HeaderOrg";
import "../../styles/Organizador/PrincipalOrg.css";
import fundo from "../../assets/fundo.png";

const banners = [fundo, fundo, fundo];

const eventos = [
  "Sustentabilidade e Inovação",
  "Pesquisa, Ciência e Inovação",
  "Gestão e Inovação no Ensino Superior",
  "Metodologias Ativas na Educação",
  "Desafios e Perspectivas na Educação",
].map((titulo, i) => ({ id: String(i + 1), titulo, imagem: fundo }));

export default function PrincipalOrg() {
  const navigate = useNavigate();
  const [atual, setAtual] = useState(1);

  const n = banners.length;
  const posicoes = [(atual - 1 + n) % n, atual, (atual + 1) % n];

  return (
    <main className="org-home">
      <HeaderOrg />

      {/* BANNERS */}
      <section className="org-area-banners">
        <div className="org-banners">
          {posicoes.map((i, pos) => (
            <button
              key={pos}
              className="org-banner"
              onClick={() => setAtual(i)}
            >
              <img src={banners[i]} alt="" />
            </button>
          ))}
        </div>

        <div className="org-indicadores">
          {banners.map((_, i) => (
            <button
              key={i}
              className={i === atual ? "org-indicador ativo" : "org-indicador"}
              onClick={() => setAtual(i)}
              aria-label={`Banner ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* RECENTES */}
      <section className="org-recentes">
        <div className="org-titulo-recentes">
          <h1>Recentes</h1>
          <button
            className="org-ver-todos"
            onClick={() => navigate("/VerTodosOrg")}
          >
            Ver todos <ArrowRight />
          </button>
        </div>

        <div className="org-lista-eventos">
          {eventos.map((e) => (
            <button
              key={e.id}
              className="org-evento-card"
              onClick={() => navigate(`/evento/${e.id}`)}
            >
              <img src={e.imagem} alt={e.titulo} />
            </button>
          ))}
        </div>
      </section>

      {/* BOTÃO FLUTUANTE: CRIAR EVENTO */}
      <button
        type="button"
        className="org-criar"
        aria-label="Criar evento"
        onClick={() => navigate("/CriarEvento")}
      >
        <Plus size={32} strokeWidth={2.5} />
      </button>
    </main>
  );
}