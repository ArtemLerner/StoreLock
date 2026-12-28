FROM node:26-alpine AS deps
RUN npm i -g pnpm@12.29.0
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/shared/package.json packages/shared/
RUN pnpm install --frozen-lockfile --prod --filter "@app/api..."

FROM node:26-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --from=deps /app ./
COPY apps/api/src apps/api/src
COPY packages/shared/src packages/shared/src
USER node
CMD ["node", "apps/api/src/server.ts"]
