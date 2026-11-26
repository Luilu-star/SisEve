import { createContext, useContext, useState, type ReactNode } from "react";

type BuscaContextType = {
  busca: string;
  setBusca: (valor: string) => void;
};

const BuscaContext = createContext<BuscaContextType | undefined>(undefined);

export function BuscaProvider({ children }: { children: ReactNode }) {
  const [busca, setBusca] = useState("");

  return (
    <BuscaContext.Provider value={{ busca, setBusca }}>
      {children}
    </BuscaContext.Provider>
  );
}
// eslint-disable-next-line react-refresh/only-export-components
export function useBusca() {
  const contexto = useContext(BuscaContext);
  if (!contexto) {
    throw new Error("useBusca deve ser usado dentro de <BuscaProvider>");
  }
  return contexto;
}