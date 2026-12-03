# brev.ly — web

SPA do encurtador de URLs.

**Stack:** TypeScript, React 19, Vite, Tailwind CSS v4, React Router, TanStack Query, React Hook Form, Zod, Phosphor Icons, Sonner.

## Scripts

| Script | O que faz |
| --- | --- |
| `pnpm dev` | Servidor de desenvolvimento em http://localhost:5173 |
| `pnpm build` | Typecheck + build de produção |
| `pnpm preview` | Serve o build localmente |

## Variáveis de ambiente

```
VITE_FRONTEND_URL=   # URL onde o front roda (usada para montar/copiar os links encurtados)
VITE_BACKEND_URL=    # URL da API
```

## Páginas

- `/` — formulário "Novo link" + lista "Meus links" (copiar, apagar, baixar CSV)
- `/:shortUrl` — busca o link na API, incrementa o acesso e redireciona para a URL original
- qualquer outra rota (ou link inexistente) — página 404 "Link não encontrado"

## UX

- Empty state, estado de carregamento (barra de progresso + spinners) e estado de erro com "Tentar novamente".
- Botões desabilitados conforme o estado (formulário vazio, salvando, lista vazia, exportando).
- Mensagens de validação nos campos e toasts para cópia/erros.
- Layout mobile first, seguindo o Figma (desktop em duas colunas, mobile empilhado).
- Lista com scroll infinito, consumindo a paginação por cursor da API.
