# Build stage
FROM oven/bun:1.1 as builder

# Declare build arguments
ARG VITE_API_URL
ARG NODE_ENV=production

# Convert ARG to ENV so they're available during build
ENV VITE_API_URL=$VITE_BASE_API_URL
ENV NODE_ENV=$NODE_ENV

WORKDIR /app
COPY package.json bun.lockb* ./
RUN bun install
COPY . .
RUN bun run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80