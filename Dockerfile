# Stage 1: Build
FROM oven/bun:1-alpine AS builder

WORKDIR /app

COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile || bun install

COPY . .
RUN bun run build

# Stage 2: Production
FROM oven/bun:1-alpine

WORKDIR /app

ENV NODE_ENV=production

# Install ONLY production dependencies
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile --production

# Copy built application
COPY --from=builder /app/build ./build
COPY --from=builder /app/static ./static

EXPOSE 3000

CMD ["bun", "build/index.js"]
