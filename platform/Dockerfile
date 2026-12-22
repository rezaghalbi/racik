# Multi-stage image for the Racik API.
# Build context must be the repository root:
#   docker build -f platform/Dockerfile -t racik:local .

FROM node:24-slim AS build
WORKDIR /workspace

ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable

COPY package.json pnpm-workspace.yaml tsconfig.base.json ./
COPY apps/api/package.json apps/api/package.json
RUN pnpm install --no-frozen-lockfile

COPY apps/api apps/api
RUN pnpm --filter @racik/api build

FROM node:24-slim AS runtime
WORKDIR /app

ENV NODE_ENV=production

COPY --from=build /workspace/node_modules ./node_modules
COPY --from=build /workspace/apps/api/node_modules ./apps/api/node_modules
COPY --from=build /workspace/apps/api/dist ./apps/api/dist
COPY --from=build /workspace/apps/api/package.json ./apps/api/package.json

EXPOSE 8080
CMD ["node", "apps/api/dist/main.js"]
