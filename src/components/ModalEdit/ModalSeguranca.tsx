import { useState } from "react";
import type { ReactNode } from "react";
import {
  ChevronDown,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
  Monitor,
  MonitorSmartphone,
  ShieldCheck,
  Smartphone
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import Modal from "./Modal";

// Uma seção que abre e fecha
interface ItemProps {
  Icone: LucideIcon;
  titulo: string;
  subtitulo: string;
  aberta: boolean;
  aoAlternar: () => void;
  children: ReactNode;
}

function Item({ Icone, titulo, subtitulo, aberta, aoAlternar, children }: ItemProps) {
  return (
    <div className={aberta ? "ajuda-item aberto" : "ajuda-item"}>
      <button
        type="button"
        className="ajuda-cabecalho"
        onClick={aoAlternar}
        aria-expanded={aberta}
      >
        <Icone />
        <div className="ajuda-texto">
          <strong>{titulo}</strong>
          <span>{subtitulo}</span>
        </div>
        <ChevronDown className="ajuda-seta" />
      </button>

      {/* Sempre no DOM para a abertura ser animada; escondido quando fechado */}
      <div className="ajuda-corpo">
        <div className="ajuda-corpo-recorte">
          <div className="ajuda-corpo-conteudo">{children}</div>
        </div>
      </div>
    </div>
  );
}

type Secao = "senha" | "email" | "dispositivos";

interface Aviso {
  secao: Secao;
  tipo: "erro" | "sucesso";
  texto: string;
}

interface Dispositivo {
  id: number;
  nome: string;
  detalhe: string;
  tipo: "computador" | "celular";
  atual: boolean;
}

const CHAVE_EMAIL = "emailRecuperacao";

const emailValido = (valor: string) => /^\S+@\S+\.\S+$/.test(valor.trim());

function carregarEmail(): string {
  try {
    return localStorage.getItem(CHAVE_EMAIL) ?? "";
  } catch {
    return "";
  }
}

// Exemplo: troque pelos dispositivos reais vindos do back-end
const dispositivosIniciais: Dispositivo[] = [
  { id: 1, nome: "Chrome no Windows", detalhe: "Último acesso: agora", tipo: "computador", atual: true },
  { id: 2, nome: "Safari no iPhone", detalhe: "Último acesso: há 2 dias", tipo: "celular", atual: false },
  { id: 3, nome: "Firefox no Linux", detalhe: "Último acesso: há 5 dias", tipo: "computador", atual: false }
];

// Campo de senha com botão de mostrar/ocultar
interface CampoSenhaProps {
  id: string;
  rotulo: string;
  valor: string;
  autoComplete: string;
  aoMudar: (valor: string) => void;
}

function CampoSenha({ id, rotulo, valor, autoComplete, aoMudar }: CampoSenhaProps) {
  const [visivel, setVisivel] = useState(false);

  return (
    <div className="modal-campo">
      <label htmlFor={id}>{rotulo}</label>
      <div className="campo-senha">
        <input
          id={id}
          type={visivel ? "text" : "password"}
          autoComplete={autoComplete}
          value={valor}
          onChange={(e) => aoMudar(e.target.value)}
        />
        <button
          type="button"
          className="campo-senha-olho"
          onClick={() => setVisivel((v) => !v)}
          aria-label={visivel ? "Ocultar senha" : "Mostrar senha"}
        >
          {visivel ? <EyeOff /> : <Eye />}
        </button>
      </div>
    </div>
  );
}

interface Props {
  onFechar: () => void;
}

export default function ModalSeguranca({ onFechar }: Props) {
  // Só uma seção aberta por vez
  const [aberta, setAberta] = useState<Secao | null>(null);
  const [aviso, setAviso] = useState<Aviso | null>(null);

  // Alterar senha
  const [atual, setAtual] = useState("");
  const [nova, setNova] = useState("");
  const [confirmacao, setConfirmacao] = useState("");

  // E-mail de recuperação
  const [emailRecuperacao, setEmailRecuperacao] = useState(carregarEmail);

  // Dispositivos conectados
  const [dispositivos, setDispositivos] = useState(dispositivosIniciais);

  function alternar(secao: Secao) {
    setAberta((anterior) => (anterior === secao ? null : secao));
    setAviso(null);
  }

  const erro = (secao: Secao, texto: string) =>
    setAviso({ secao, tipo: "erro", texto });
  const sucesso = (secao: Secao, texto: string) =>
    setAviso({ secao, tipo: "sucesso", texto });

  function salvarSenha(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!atual) return erro("senha", "Informe sua senha atual.");
    if (nova.length < 8) return erro("senha", "A nova senha deve ter pelo menos 8 caracteres.");
    if (nova === atual) return erro("senha", "A nova senha deve ser diferente da atual.");
    if (nova !== confirmacao) return erro("senha", "A confirmação não confere com a nova senha.");

    // TODO: enviar { atual, nova } para o back-end
    setAtual("");
    setNova("");
    setConfirmacao("");
    sucesso("senha", "Senha alterada com sucesso.");
  }

  function salvarEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!emailValido(emailRecuperacao)) {
      return erro("email", "Informe um e-mail válido.");
    }

    // TODO: enviar para o back-end
    try {
      localStorage.setItem(CHAVE_EMAIL, emailRecuperacao.trim());
    } catch {
      return erro("email", "Não foi possível salvar o e-mail.");
    }
    sucesso("email", "E-mail de recuperação salvo.");
  }

  function encerrar(id: number) {
    // TODO: encerrar a sessão no back-end
    setDispositivos((lista) => lista.filter((d) => d.id !== id));
  }

  function encerrarOutros() {
    // TODO: encerrar as outras sessões no back-end
    setDispositivos((lista) => lista.filter((d) => d.atual));
  }

  const avisoDe = (secao: Secao) =>
    aviso?.secao === secao && (
      <p
        className={aviso.tipo === "erro" ? "modal-erro" : "modal-sucesso"}
        role={aviso.tipo === "erro" ? "alert" : "status"}
      >
        {aviso.texto}
      </p>
    );

  const temOutros = dispositivos.some((d) => !d.atual);

  return (
    <Modal
      titulo="Segurança"
      descricao="Gerencie a segurança da sua conta."
      icone={<ShieldCheck />}
      onFechar={onFechar}
      rodape={
        <button type="button" className="botao-cancelar" onClick={onFechar}>
          Fechar
        </button>
      }
    >
      <div className="ajuda-lista">
        {/* ===== ALTERAR SENHA ===== */}
        <Item
          Icone={KeyRound}
          titulo="Alterar senha"
          subtitulo="Atualize a senha de acesso à sua conta"
          aberta={aberta === "senha"}
          aoAlternar={() => alternar("senha")}
        >
          <form className="modal-form" onSubmit={salvarSenha}>
            <CampoSenha
              id="senha-atual"
              rotulo="Senha atual"
              autoComplete="current-password"
              valor={atual}
              aoMudar={setAtual}
            />
            <CampoSenha
              id="senha-nova"
              rotulo="Nova senha"
              autoComplete="new-password"
              valor={nova}
              aoMudar={setNova}
            />
            <CampoSenha
              id="senha-confirmacao"
              rotulo="Confirmar nova senha"
              autoComplete="new-password"
              valor={confirmacao}
              aoMudar={setConfirmacao}
            />

            {avisoDe("senha")}

            <button type="submit" className="botao-salvar ajuda-enviar">
              Salvar senha
            </button>
          </form>
        </Item>

        {/* ===== E-MAIL DE RECUPERAÇÃO ===== */}
        <Item
          Icone={Mail}
          titulo="E-mail de recuperação"
          subtitulo="Usado para recuperar o acesso à conta"
          aberta={aberta === "email"}
          aoAlternar={() => alternar("email")}
        >
          <form className="modal-form" onSubmit={salvarEmail}>
            <div className="modal-campo">
              <label htmlFor="email-recuperacao">E-mail de recuperação</label>
              <input
                id="email-recuperacao"
                type="email"
                placeholder="exemplo@email.com"
                value={emailRecuperacao}
                onChange={(e) => setEmailRecuperacao(e.target.value)}
              />
            </div>

            {avisoDe("email")}

            <button type="submit" className="botao-salvar ajuda-enviar">
              Salvar e-mail
            </button>
          </form>
        </Item>

        {/* ===== DISPOSITIVOS CONECTADOS ===== */}
        <Item
          Icone={MonitorSmartphone}
          titulo="Dispositivos conectados"
          subtitulo="Veja onde a sua conta está conectada"
          aberta={aberta === "dispositivos"}
          aoAlternar={() => alternar("dispositivos")}
        >
          <ul className="dispositivos">
            {dispositivos.map((d) => {
              const Icone = d.tipo === "celular" ? Smartphone : Monitor;

              return (
                <li className="dispositivo" key={d.id}>
                  <Icone />

                  <div className="dispositivo-texto">
                    <strong>{d.nome}</strong>
                    <span>{d.detalhe}</span>
                  </div>

                  {d.atual ? (
                    <span className="dispositivo-etiqueta">Este dispositivo</span>
                  ) : (
                    <button
                      type="button"
                      className="botao-cancelar dispositivo-sair"
                      onClick={() => encerrar(d.id)}
                    >
                      Encerrar
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          {temOutros ? (
            <button
              type="button"
              className="botao-cancelar dispositivos-sair-todos"
              onClick={encerrarOutros}
            >
              Encerrar todas as outras sessões
            </button>
          ) : (
            <p className="modal-dica dispositivos-vazio">
              Nenhum outro dispositivo conectado.
            </p>
          )}
        </Item>
      </div>
    </Modal>
  );
}