import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Header from "../../components/Headers/Header";
import "../../styles/Usuario/Principal.css";
import fundo from "../../assets/fundo.png";

const banners = [fundo, fundo, fundo];

const eventos = [
  "Sustentabilidade e Inovação",
  "Pesquisa, Ciência e Inovação",
  "Gestão e Inovação no Ensino Superior",
  "Metodologias Ativas na Educação",
  "Desafios e Perspectivas na Educação",
].map((titulo, i) => ({ id: String(i + 1), titulo, imagem: fundo }));

export default function Principal() {
  const navigate = useNavigate();
  const [atual, setAtual] = useState(1);

  const n = banners.length;
  const posicoes = [(atual - 1 + n) % n, atual, (atual + 1) % n];

  return (
    <main className="home">

      <Header />

      {/* BANNERS */}
      <section className="area-banners">
        <div className="banners">
          {posicoes.map((i, pos) => (
            <button key={pos} className="banner" onClick={() => setAtual(i)}>
              <img src={banners[i]} alt="" />
            </button>
          ))}
        </div>

        <div className="indicadores">
          {banners.map((_, i) => (
            <button
              key={i}
              className={i === atual ? "indicador ativo" : "indicador"}
              onClick={() => setAtual(i)}
              aria-label={`Banner ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* RECENTES */}
      <section className="recentes">
        <div className="titulo-recentes">
          <h1>Recentes</h1>
          <button className="ver-todos" onClick={() => navigate("/Vertodos")}>
            Ver todos <ArrowRight />
          </button>
        </div>

        <div className="lista-eventos">
          {eventos.map((e) => (
            <button
              key={e.id}
              className="evento-card"
              onClick={() => navigate(`/evento/${e.id}`)}
            >
              <img src={e.imagem} alt={e.titulo} />
            </button>
          ))}
        </div>
      </section>

    </main>
  );
}