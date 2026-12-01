# Dockerfile.builder
# Production container for the visual Builder (builder/) on Coolify.
# The app renders pages with the real library components, so it needs the library sources
# (src/components/lib, src/styles, public/images) next to it at runtime.
FROM node:22-alpine AS build
WORKDIR /app

COPY builder/package.json builder/package-lock.json builder/
RUN cd builder && npm ci
# Components import peers (three, apexcharts) from outside builder/: make them resolvable.
RUN ln -s /app/builder/node_modules /app/node_modules

COPY src/components/lib src/components/lib
COPY src/styles src/styles
COPY public/images public/images
COPY builder builder
RUN cd builder && ASTRO_TELEMETRY_DISABLED=1 npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4400 ACK_ROOT=/app

COPY --from=build /app/src src
COPY --from=build /app/public public
COPY --from=build /app/builder/node_modules builder/node_modules
COPY --from=build /app/builder/dist builder/dist
COPY builder/package.json builder/package.json

EXPOSE 4400
HEALTHCHECK --interval=20s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:4400/api/schema >/dev/null || exit 1

CMD ["node", "builder/dist/server/entry.mjs"]
