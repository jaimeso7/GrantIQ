# Railway Node application. Keep in sync with the default Dockerfile.
FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates libgomp1 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
# Copy only application source and public starter configuration, never private research/data.
COPY node ./node
COPY config/organization.yaml ./config/organization.yaml
COPY config/workspace-guide.json ./config/workspace-guide.json
COPY config/examples ./config/examples
ENV GRANTIQ_MODEL_CACHE=/app/models
# Bake the public MiniLM model into the image so redeployments need no writable model volume.
RUN npm run build && npm run model:download && chown -R node:node /app
ENV NODE_ENV=production HOST=0.0.0.0 GRANTIQ_SEMANTIC_MODE=local
USER node
EXPOSE 3000
# Direct Node entry point receives Railway's termination signal for graceful shutdown.
CMD ["node", "node/server.js"]
