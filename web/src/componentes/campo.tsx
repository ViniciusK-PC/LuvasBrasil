import type { ComponentProps, ReactNode } from "react";

type Base = { rotulo: string; nome: string; erro?: string; dica?: string; className?: string };

function Moldura({ rotulo, nome, erro, dica, className, children }: Base & { children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ""}`}>
      <label htmlFor={nome} className="font-semibold">
        {rotulo}
      </label>
      {children}
      {erro ? (
        <p id={`${nome}-nota`} className="text-sm font-semibold text-erro">
          {erro}
        </p>
      ) : (
        dica && (
          <p id={`${nome}-nota`} className="text-sm text-cinza">
            {dica}
          </p>
        )
      )}
    </div>
  );
}

function acessivel({ nome, erro, dica }: Base) {
  return {
    id: nome,
    name: nome,
    "aria-invalid": erro ? true : undefined,
    "aria-describedby": erro || dica ? `${nome}-nota` : undefined,
  };
}

export function Campo({ rotulo, nome, erro, dica, className, ...resto }: Base & ComponentProps<"input">) {
  const base = { rotulo, nome, erro, dica, className };
  return (
    <Moldura {...base}>
      <input {...acessivel(base)} {...resto} className="campo" />
    </Moldura>
  );
}

export function CampoTexto({ rotulo, nome, erro, dica, className, ...resto }: Base & ComponentProps<"textarea">) {
  const base = { rotulo, nome, erro, dica, className };
  return (
    <Moldura {...base}>
      <textarea {...acessivel(base)} rows={6} {...resto} className="campo" />
    </Moldura>
  );
}

export function CampoEscolha({ rotulo, nome, erro, dica, className, ...resto }: Base & ComponentProps<"select">) {
  const base = { rotulo, nome, erro, dica, className };
  return (
    <Moldura {...base}>
      <select {...acessivel(base)} {...resto} className="campo" />
    </Moldura>
  );
}
