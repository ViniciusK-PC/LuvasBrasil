# Luvas Brasil Rio Grande do Sul

Loja de artigos para goleiro.

| Pasta | O que é | Tecnologia |
| --- | --- | --- |
| `api/` | API, banco e regras da loja | Java 21, Spring Boot 4, PostgreSQL (Neon) |
| `web/` | Loja e painel | Next.js 16, Tailwind |

## Rodar

Precisa do JDK 21 (com `JAVA_HOME` apontando para ele) e do Node. São dois terminais abertos ao mesmo tempo:

```powershell
cd api
.\mvnw.cmd spring-boot:run
```

```powershell
cd web
npm run dev
```

- Loja: http://localhost:3000
- Painel: http://localhost:3000/admin (o e-mail e a senha estão em `api/.env`)

Em outra máquina, antes da primeira vez: copie `api/.env.example` para `api/.env` e preencha, copie `web/.env.example`
para `web/.env.local` e rode `npm install` dentro de `web`.

## Pôr no ar

A loja e a API ficam na Vercel, num projeto só (veja `vercel.json`). Na pasta principal:

```powershell
vercel deploy --prod
```

Os segredos (banco, senha do painel, chave das fotos) ficam na Vercel, em Settings > Environment Variables, com os mesmos nomes de `api/.env.example`.

As fotos dos produtos ficam na Cloudflare, num espaço do R2 chamado `luvas-brasil-fotos`: a foto normal na raiz e a pequena dentro de
`p/`, com o mesmo nome. O endereço público está em `web/next.config.ts`. É um endereço provisório da Cloudflare, com limite de acessos;
quando a loja tiver domínio próprio, ligue-o ao espaço (Settings > Custom Domains) e troque lá.

## Testar

```powershell
cd api
.\mvnw.cmd test
```

## Onde mexer

- **Nome da loja, avisos do topo, contato e campanha:** `web/src/lib/loja.ts`
- **Desconto no Pix e parcelas:** `CONDICOES`, no mesmo arquivo. Os valores atuais são de exemplo
- **Logo:** `web/src/componentes/marca.tsx`, com as cores do tema; o ícone da aba é `web/src/app/icon.svg`. As imagens para usar fora do
  site estão em `logo/`
- **Página Catálogo** (`/catalogo`): os produtos entram sozinhos; as fichas técnicas, as medidas e o guia ficam em `web/src/lib/catalogo.ts`,
  os goleiros do Time N1 Pro em `web/src/lib/goleiros.ts` e as fotos da N1 em `web/public/n1`
- **Banners e faixas da página inicial:** `web/src/lib/vitrine.ts`. As luvas sem fundo ficam em `web/public/vitrine`; um banner
  pronto vai em `web/public/banners`
- **Menu e filtros:** montam sozinhos a partir da categoria e do modelo de cada produto
- **Tipos de produto do painel** (luvas, camisas, bolas...): `Tipo.java`, na API, e `TIPOS` em `web/src/lib/rotulos.ts`
- **Tabela de medidas da página do produto:** `web/src/lib/medidas.ts`. É genérica; confira com a do fornecedor
- **Cores e fontes:** `web/src/app/globals.css`
- **Senha do painel:** `ADMIN_SENHA`. No site, na Vercel (depois ponha no ar de novo); neste computador, em `api/.env`
- **Ordem do catálogo:** o produto cadastrado por último aparece primeiro
- **Produtos de exemplo:** desligados. Com `DADOS_DEMO=true` em `api/.env`, entram quando o catálogo está vazio
- **Estrutura do banco:** `api/src/main/resources/db/migration`. Não edite um arquivo que já rodou; crie o próximo (`V3__...sql`)

## Onde ficam os dados

O banco fica no Neon. **A loja deste computador usa o mesmo banco do site:** o que você muda aqui, muda lá.

As fotos ficam na Cloudflare, e apagar uma foto no painel apaga de lá. Em `api/data` há uma cópia das primeiras 1.549: as originais, em
`uploads`, e as reduzidas, em `fotos`. O `loja.db` é o banco antigo.
