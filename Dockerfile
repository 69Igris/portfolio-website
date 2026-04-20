# syntax=docker/dockerfile:1.7

# ---- Build stage ----------------------------------------------------------
FROM node:20.11-alpine AS build
WORKDIR /app

# Install production dependencies using a reproducible lockfile install.
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
ENV NODE_ENV=production
RUN npm run build

# ---- Runtime stage --------------------------------------------------------
FROM nginx:1.27-alpine AS runtime

# Drop privileges and only serve the static bundle.
RUN addgroup -S web && adduser -S web -G web

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --spider --quiet http://127.0.0.1:8080/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
