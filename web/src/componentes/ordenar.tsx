"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ORDENS } from "@/lib/rotulos";
import { Icone } from "./icone";

export function Ordenar({ atual }: { atual: string }) {
  const router = useRouter();
  const params = useSearchParams();

  function mudar(ordem: string) {
    const novos = new URLSearchParams(params);
    novos.set("ordem", ordem);
    novos.delete("pagina");
    router.push(`/produtos?${novos}`, { scroll: false });
  }

  return (
    <label className="relative flex items-center">
      <span className="sr-only">Ordenar por</span>
      <select
        value={atual}
        onChange={(e) => mudar(e.target.value)}
        className="h-full appearance-none bg-transparent pr-9 pl-4 font-titulo text-xs font-bold tracking-[0.1em] text-cinza uppercase focus-visible:outline-offset-[-3px] lg:pl-0"
      >
        {Object.entries(ORDENS).map(([valor, nome]) => (
          <option key={valor} value={valor}>
            {nome}
          </option>
        ))}
      </select>
      <Icone nome="baixo" className="pointer-events-none absolute right-3 size-4 text-cinza" />
    </label>
  );
}
