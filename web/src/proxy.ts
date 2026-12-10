import { NextResponse, type NextRequest } from "next/server";

/** Só evita abrir o painel sem login. Quem protege os dados de verdade é a API. */
export function proxy(request: NextRequest) {
  if (!request.cookies.has("sessao") && request.nextUrl.pathname !== "/admin/entrar") {
    return NextResponse.redirect(new URL("/admin/entrar", request.url));
  }
}

export const config = { matcher: "/admin/:path*" };
