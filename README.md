# brev.ly

Encurtador de URLs FullStack — desafio prático da Fase 1 da Pós Tech Developer 360 (Rocketseat).

```
brev-ly/
├── server/   # API (Back-end + DevOps): Fastify, Drizzle, Postgres, Cloudflare R2, Docker
└── web/      # SPA (Front-end): React, Vite, Tailwind, React Query, React Hook Form, Zod
```

## Pré-requisitos

- Node.js 20+ e pnpm (`corepack enable pnpm`)
- Docker (para o Postgres)
- Um bucket no Cloudflare R2 com acesso público (para o export de CSV)

## Rodando localmente

### 1. API

```bash
cd server
cp .env.example .env          # preencha as variáveis do Cloudflare R2
cp env.test.example .env.test
docker compose up -d db       # sobe o Postgres (cria também o banco de testes)
pnpm install
pnpm db:migrate               # aplica as migrations
pnpm dev                      # http://localhost:3333 — docs em /docs
```

### 2. Web

```bash
cd web
cp .env.example .env
pnpm install
pnpm dev                      # http://localhost:5173
```

## Funcionalidades

| Requisito | Back-end | Front-end |
| --- | --- | --- |
| Criar link | `POST /links` | Formulário "Novo link" |
| Bloquear URL encurtada mal formatada | Validação Zod (400) | Validação no formulário |
| Bloquear URL encurtada duplicada | Constraint `UNIQUE` (409) | Mensagem no campo |
| Deletar link | `DELETE /links/:id` | Botão lixeira (com confirmação) |
| Obter URL original | `GET /links/:shortUrl` | Página `/:shortUrl` redireciona |
| Listar links (performático) | `GET /links?cursor=&pageSize=` (keyset pagination) | Scroll infinito |
| Incrementar acessos | `PATCH /links/:id/access` (update atômico) | Ao abrir `/:shortUrl` |
| Exportar CSV via CDN | `POST /links/exports` (stream → R2, nome aleatório único) | Botão "Baixar CSV" |

Decisão: deletar e incrementar acessos usam o **id** do link (consistente nas duas operações).
A busca da URL original usa a **URL encurtada**, que é o que a página de redirecionamento tem em mãos.

Veja os READMEs de [`server`](./server/README.md) e [`web`](./web/README.md) para detalhes.
# brev-ly
