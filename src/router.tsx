
import { Route, Routes, BrowserRouter } from "react-router-dom";

import Home from "./pages/Home";
import Redefinir from "./pages/Redefinir";
import Cadastro from "./pages/Cadastro";
import CadEmail from "./pages/CadEmail";
import Verificacao from "./pages/Verificacao";
import Conc from "./pages/Conc";
import CodRedefine from "./pages/CodRedefine";
import Principal from "./pages/Usuario/Principal";
import Perfil from "./pages/Usuario/Perfil";
import Espera from "./pages/Usuario/Espera";
import Inscricoes from "./pages/Usuario/Inscricoes";
import Certificados from "./pages/Usuario/Certificados";
import EditPerfil from "./pages/Usuario/EditPerfil";
import VerTodos from "./pages/VerTodos";
import Pesquisa from "./pages/Pesquisa";
import RedefinirSenha from "./pages/RedefinirSenha";
import TelaEvento from "./pages/Usuario/TelaEvento";

import MeusEventos from "./pages/Organizador/MeusEventos";
import CriarEvento from "./pages/Organizador/CriarEvento";
import PrincipalOrg from "./pages/Organizador/PrincipalOrg";


function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/redefinicao" element={<Redefinir />} />
        <Route path="/redefinicao/verificacao" element={<CodRedefine />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/cadastro/email" element={<CadEmail />} />
        <Route path="/cadastro/verificacao" element={<Verificacao />} />
        <Route path="/cadastro/conc" element={<Conc />} />
        <Route path="/principal" element={<Principal />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/espera" element={<Espera />} />
        <Route path="/inscricoes" element={<Inscricoes />} />
        <Route path="/certificados" element={<Certificados />} />
        <Route path="/EditPerfil" element={<EditPerfil />} />
        <Route path="/Vertodos" element={<VerTodos />} />
        <Route path="/pesquisa" element={<Pesquisa />} />
        <Route path="/RedefinirSenha" element={<RedefinirSenha />} />

        <Route path="/MeusEventos" element={<MeusEventos />} />
        <Route path="/CriarEvento" element={<CriarEvento />} />
        <Route path="/PrincipalOrg" element={<PrincipalOrg />} />

        <Route path="/evento/:id" element={<TelaEvento />} />

      </Routes>
    </BrowserRouter>
  );
}

export default Router;
