FROM node:22-slim AS builder
WORKDIR /app

COPY package.json package-lock.json* bun.lock* ./
RUN npm install --no-audit --no-fund

COPY index.html tsconfig.json vite.config.ts server.ts ./
COPY server ./server
COPY public ./public
COPY src ./src
COPY data ./data

RUN npm run build && npm prune --omit=dev

FROM node:22-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./server.ts
COPY --from=builder /app/server ./server
COPY --from=builder /app/data ./data

EXPOSE 3000
CMD ["npm", "start"]
