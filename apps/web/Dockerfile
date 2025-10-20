# syntax=docker/dockerfile:1

FROM node:20-alpine AS build
# Build from repo root context to include shared files
WORKDIR /app
# Copy manifests for dependency installation (root + workspaces we need)
COPY package.json package-lock.json* ./
COPY apps/web/package.json ./apps/web/package.json
# Install dependencies (workspaces)
RUN npm ci --workspaces --include=dev || npm install --workspaces
# Copy config and sources
COPY tsconfig.json ./tsconfig.json
COPY tsconfig.settings.json ./tsconfig.settings.json
COPY apps/web/tsconfig.json ./apps/web/tsconfig.json
COPY apps/web ./apps/web
COPY src ./src
COPY vite.config.ts ./vite.config.ts
# Allow Vite env to be provided at build time
ARG VITE_API_BASE_URL
ARG VITE_SSE_BASE_URL
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}
ENV VITE_SSE_BASE_URL=${VITE_SSE_BASE_URL}
# Build web app
WORKDIR /app/apps/web
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
RUN npm i -g serve
COPY --from=build /app/apps/web/build ./build
EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]
