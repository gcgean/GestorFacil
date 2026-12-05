FROM node:24-bookworm-slim AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci
FROM deps AS builder
COPY . .
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3180
ARG NEXT_PUBLIC_SHOW_PUBLIC_PRICES=false
ARG NEXT_PUBLIC_WHATSAPP_NUMBER=
ARG NEXT_PUBLIC_BOOKING_URL=
ARG PRODUCTION_READY=false
ARG PRIVACY_CONTROLLER=
ARG PRIVACY_EMAIL=
ARG RETENTION_DAYS=90
ENV PRIVACY_CONTROLLER=$PRIVACY_CONTROLLER PRIVACY_EMAIL=$PRIVACY_EMAIL RETENTION_DAYS=$RETENTION_DAYS
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL NEXT_PUBLIC_SHOW_PUBLIC_PRICES=$NEXT_PUBLIC_SHOW_PUBLIC_PRICES NEXT_PUBLIC_WHATSAPP_NUMBER=$NEXT_PUBLIC_WHATSAPP_NUMBER NEXT_PUBLIC_BOOKING_URL=$NEXT_PUBLIC_BOOKING_URL PRODUCTION_READY=$PRODUCTION_READY NEXT_TELEMETRY_DISABLED=1
RUN npm run build
FROM node:24-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0 DATABASE_PATH=/app/data/gestorfacil.sqlite NEXT_TELEMETRY_DISABLED=1
RUN mkdir /app/data && chown node:node /app/data
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"
CMD ["node","server.js"]
