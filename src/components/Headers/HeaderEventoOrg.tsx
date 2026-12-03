import { useNavigate } from "react-router-dom";
import { ArrowLeft, UserRound } from "lucide-react";

import { useBusca } from "../BuscaContext";
import "../../styles/Organizador/HeaderEventoOrg.css";

type HeaderEventoProps = {
  textoVoltar?: string;
  aoVoltar?: () => void;
  aoAbrirPerfil?: () => void;
};

function HeaderEvento({
  textoVoltar = "Voltar para eventos",
  aoVoltar,
  aoAbrirPerfil,
}: HeaderEventoProps) {
  // Foto salva em EditPerfil (null se ainda não existir)
  const fotoPerfil = localStorage.getItem("fotoPerfil");

  const { setBusca } = useBusca();
  const navigate = useNavigate();

  const voltar = () => {
    setBusca(""); // limpa a pesquisa ao sair da tela
    if (aoVoltar) aoVoltar();
    else navigate(-1);
  };

  const abrirPerfil = () => {
    setBusca("");
    if (aoAbrirPerfil) aoAbrirPerfil();
    else navigate("/PerfilOrg");
  };

  return (
    <header className="hev-header">
      <button type="button" className="hev-voltar" onClick={voltar}>
        <ArrowLeft className="hev-icone-voltar" />
        {textoVoltar}
      </button>

      <button
        type="button"
        className="hev-perfil"
        aria-label="Perfil"
        onClick={abrirPerfil}
      >
        {fotoPerfil ? (
          <img
            className="hev-foto-perfil"
            src={fotoPerfil}
            alt="Foto de perfil"
          />
        ) : (
          <UserRound className="hev-icone-perfil" />
        )}
      </button>
    </header>
  );
}

export default HeaderEvento;