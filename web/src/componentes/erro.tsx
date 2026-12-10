"use client";

import { useEffect } from "react";
import { Vazio } from "./vazio";

export function Erro({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Vazio
      pagina
      inicio="Não deu para"
      destaque="carregar"
      frase="O servidor da loja não respondeu. Espere um instante e tente de novo."
      acao={
        <button type="button" onClick={() => retry()} className="botao min-h-14 px-8">
          Tentar de novo
        </button>
      }
    />
  );
}
