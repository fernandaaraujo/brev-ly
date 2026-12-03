# brev.ly — server

API do encurtador de URLs.

**Stack:** TypeScript, Fastify, Drizzle ORM, Postgres, Zod, Cloudflare R2 (S3 SDK), Vitest, Docker.

## Scripts

| Script | O que faz |
| --- | --- |
| `pnpm dev` | Sobe a API em modo watch (lê `.env`) |
| `pnpm build` / `pnpm start` | Build com tsup e execução do build |
| `pnpm db:generate` | Gera uma nova migration a partir do schema |
| `pnpm db:migrate` | **Executa as migrations do banco** |
| `pnpm db:studio` | Abre o Drizzle Studio |
| `pnpm test` | Roda os testes (usa `.env.test` e aplica as migrations antes) |
| `pnpm typecheck` | Checagem de tipos |

## Variáveis de ambiente

Veja `.env.example`:

```
PORT=
DATABASE_URL=

CLOUDFLARE_ACCOUNT_ID=""
CLOUDFLARE_ACCESS_KEY_ID=""
CLOUDFLARE_SECRET_ACCESS_KEY=""
CLOUDFLARE_BUCKET=""
CLOUDFLARE_PUBLIC_URL=""
```

`CLOUDFLARE_PUBLIC_URL` é a URL pública do bucket (ex.: `https://pub-xxxx.r2.dev`), usada para montar o link do CSV.

## Rotas

Documentação interativa (Swagger) em `GET /docs`.

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/links` | Cria um link `{ originalUrl, shortUrl }` → `201`, `400` (mal formatado), `409` (já existe) |
| `GET` | `/links?cursor=&pageSize=` | Lista links, mais novos primeiro, paginação por cursor |
| `GET` | `/links/:shortUrl` | Busca o link pela URL encurtada → `200` / `404` |
| `PATCH` | `/links/:id/access` | Incrementa a contagem de acessos → `{ accessCount }` |
| `DELETE` | `/links/:id` | Remove o link → `204` / `404` |
| `POST` | `/links/exports` | Gera o CSV e retorna `{ reportUrl }` |
| `GET` | `/health` | Health check |

### Regras de negócio

- `shortUrl`: 3–50 caracteres, apenas letras, números, `-` e `_` (ex.: `Linkedin-Profile`).
- `originalUrl`: URL válida com `http` ou `https`.
- A unicidade da `shortUrl` é garantida no banco (`UNIQUE`), sem condição de corrida.
- O incremento de acessos é atômico (`access_count = access_count + 1`).

### Performance da listagem

Os ids são **UUIDv7** (ordenados por tempo), então a listagem usa *keyset pagination* sobre o índice
da chave primária: `WHERE id < :cursor ORDER BY id DESC LIMIT n`. O custo de cada página é constante,
ao contrário de `OFFSET`, que fica mais lento conforme a tabela cresce.

### Export de CSV

Os links são lidos com um **cursor do Postgres** e transformados em CSV via *streams*, enviados direto
para o R2 (upload multipart). A memória fica constante independentemente do volume de dados. O arquivo
recebe um nome aleatório e único (`downloads/<uuid>-links.csv`). Colunas: URL original, URL encurtada,
contagem de acessos e data de criação (ISO 8601, UTC).

## Docker

```bash
docker build -t brevly-server .
# ou, com o Postgres junto:
docker compose --profile app up -d --build
pnpm db:migrate   # aplica as migrations a partir do host
```

A imagem usa build multi-stage, apenas dependências de produção e roda com usuário não-root.
