# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
RUN corepack enable pnpm
WORKDIR /usr/src/app

# Install all dependencies (cached while the lockfile doesn't change)
FROM base AS dependencies
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Build the application
FROM dependencies AS build
COPY . .
RUN pnpm build && pnpm prune --prod

# Minimal runtime image: only production deps + compiled code, non-root user
FROM node:22-alpine AS runtime
WORKDIR /usr/src/app
ENV NODE_ENV=production
COPY --from=build --chown=node:node /usr/src/app/node_modules ./node_modules
COPY --from=build --chown=node:node /usr/src/app/dist ./dist
COPY --from=build --chown=node:node /usr/src/app/package.json ./package.json
USER node
EXPOSE 3333
CMD ["node", "dist/infra/http/server.js"]
