# ============================================================================
#                    GENESIS 7D-CRSM PLATFORM - DOCKERFILE
# ============================================================================
#
# Sovereign container for the attractor field platform
# No external dependencies - fully self-contained
#
# ============================================================================

FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Set environment variables
ENV NEXT_TELEMETRY_DISABLED 1
ENV NODE_ENV production

# Build the application
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

# Create non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built assets
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Platform metadata
LABEL org.opencontainers.image.title="Genesis 7D-CRSM Platform"
LABEL org.opencontainers.image.description="Attractor field platform for organic creator adoption"
LABEL org.opencontainers.image.vendor="AURA|AIDEN"
LABEL org.opencontainers.image.version="1.0.0"

CMD ["node", "server.js"]
