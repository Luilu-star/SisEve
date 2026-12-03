
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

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

import PerfilOrg from "./pages/Organizador/PerfilOrg";
import InscricoesOrg from "./pages/Organizador/InscricoesOrg";
import EsperaOrg from "./pages/Organizador/EsperaOrg";
import CriarEvento from "./pages/Organizador/CriarEvento";
import MeusEventos from "./pages/Organizador/MeusEventos";
import PrincipalOrg from "./pages/Organizador/PrincipalOrg";
import EventoOrg from "./pages/Organizador/EventoOrg";
import PesquisaOrg from "./pages/Organizador/PesquisaOrg";
import VerTodosOrg from "./pages/Organizador/VerTodosOrg";
import TelaEventoOrg from "./pages/Organizador/TelaEventoOrg";

import GerenciamentoUsuarios from "./pages/Administrador/GerenciamentoUsuarios";
import GerenciamentoEventos from "./pages/Administrador/GerenciamentoEventos";
import TelaEventoAdm from "./pages/Administrador/TelaEventoAdm";
import TelaEdicaoAdm from "./pages/Administrador/TelaEdicaoAdm";


import "@fortawesome/fontawesome-free/css/all.min.css";
import { BuscaProvider } from "./components/BuscaContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BuscaProvider>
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

          <Route path="/PerfilOrg" element={<PerfilOrg />} />
          <Route path="/InscricoesOrg" element={<InscricoesOrg />} />
          <Route path="/EsperaOrg" element={<EsperaOrg />} />
          <Route path="/MeusEventos" element={<MeusEventos />} />
          <Route path="/CriarEvento" element={<CriarEvento />} />
          <Route path="/PrincipalOrg" element={<PrincipalOrg />} />
          <Route path="/PesquisaOrg" element={<PesquisaOrg />} />
          <Route path="/VerTodosOrg" element={<VerTodosOrg />} />
          <Route path="/EventoOrg/:id" element={<EventoOrg />} />

          <Route path="/Usuarios" element={<GerenciamentoUsuarios />} />
          <Route path="/EventosAdm" element={<GerenciamentoEventos />} />
          

          <Route path="/evento/:id" element={<TelaEvento />} />
          <Route path="/EditarEvento/:id" element={<TelaEventoOrg />} />
          <Route path="/EventoAdm/:id" element={<TelaEventoAdm />} />
          <Route path="/EditarEventoAdm/:id" element={<TelaEdicaoAdm />} />

        </Routes>
      </BrowserRouter>
    </BuscaProvider>
  </React.StrictMode>
);
