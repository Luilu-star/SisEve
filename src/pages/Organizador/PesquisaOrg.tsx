import { useState } from "react";
import { ChevronRight, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";

import HeaderOrg from "../../components/Headers/HeaderOrg";
import { useBusca } from "../../components/BuscaContext";
import "../../styles/Complement.css";
import fundo from "../../assets/fundo.png";

const eventos = [
  "Semana da Inclusão",
  "Bullying e seus impactos emocionais",
  "Metodologias Ativas na Educação",
  "Semana de Iniciação Científica",
  "Sobre o Bullying",
  "Semana da Tecnologia",
  "O Perigo das Redes Sociais",
  "Oficina de Robótica",
  "Pesquisa, Ciência e Inovação",
  "Gestão e Inovação no Ensino Superior",
  "Metodologias Ativas na Educação",
  "Desafios e Perspectivas na Educação"
].map((titulo, i) => ({ id: i, titulo, imagem: fundo }));

const ordenacoes = ["Relevância", "Mais recentes", "A – Z"] as const;
type Ordenacao = (typeof ordenacoes)[number];

// Remove acentos e ignora maiúsculas/minúsculas ("Inclusão" → "inclusao")
const normalizar = (texto: string) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export default function Pesquisa() {
  const navigate = useNavigate();
  const [ordem, setOrdem] = useState<Ordenacao>("Relevância");
  const [menuAberto, setMenuAberto] = useState(false);

  // Texto digitado no campo de pesquisa do Header (compartilhado entre telas)
  const { busca, setBusca } = useBusca();

  const palavras = normalizar(busca).split(/\s+/).filter(Boolean);

  // Todas as palavras digitadas precisam aparecer no nome do evento
  const encontrados = eventos.filter((e) => {
    const nome = normalizar(e.titulo);
    return palavras.every((p) => nome.includes(p));
  });

  const lista = [...encontrados].sort((a, b) => {
    if (ordem === "A – Z") return a.titulo.localeCompare(b.titulo, "pt-BR");
    if (ordem === "Mais recentes") return b.id - a.id;
    return a.id - b.id; // Relevância
  });

  return (
    <div className="pagina-todos">

      <HeaderOrg />

      <section className="todos">
        <div className="titulo-todos">
          <div className="titulo-esquerda">
            <h1>Resultados correspondentes</h1>
            <button className="principais" onClick={() => { setBusca(""); navigate("/principal"); }}>
              Principais resultados <ChevronRight />
            </button>
          </div>

          <div className="ordenar">
            <button
              className="ordenar-botao"
              onClick={() => setMenuAberto((v) => !v)}
              aria-expanded={menuAberto}
            >
              <span>{ordem}</span>
              <Filter />
            </button>

            {menuAberto && (
              <ul className="ordenar-menu">
                {ordenacoes.map((o) => (
                  <li key={o}>
                    <button
                      className={o === ordem ? "ativo" : ""}
                      onClick={() => {
                        setOrdem(o);
                        setMenuAberto(false);
                      }}
                    >
                      {o}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {lista.length === 0 ? (
          <p style={{ fontSize: "calc(var(--u) * 26)", padding: "calc(var(--u) * 40) 0" }}>
            Nenhum evento encontrado para “{busca.trim()}”.
          </p>
        ) : (
          <div className="grade-eventos">
            {lista.map((e) => (
              <div className="evento-card" key={e.id}>
                <img src={e.imagem} alt={e.titulo} />
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}