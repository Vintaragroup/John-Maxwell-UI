# syntax=docker/dockerfile:1

FROM node:20-alpine AS build
# Root workdir to place shared tsconfig.settings.json where API tsconfig expects it
WORKDIR /app
# Copy just the shared tsconfig used by API's tsconfig extends
COPY tsconfig.settings.json ./tsconfig.settings.json
# Now switch into API workspace
WORKDIR /app/apps/api
# Copy only API package manifest and tsconfig first for better layer caching
COPY apps/api/package.json ./package.json
COPY apps/api/tsconfig.json ./tsconfig.json
# Install dev deps to build (tsc)
RUN npm ci || npm install
# Copy source
COPY apps/api/src ./src
# Build
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app/apps/api
ENV NODE_ENV=production
# Copy built output and package manifest
COPY --from=build /app/apps/api/dist ./dist
COPY apps/api/package.json ./package.json
# Install only production deps for runtime
RUN npm ci --omit=dev || npm install --omit=dev
EXPOSE 8080
CMD ["node", "dist/index.js"]
