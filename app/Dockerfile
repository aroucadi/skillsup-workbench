# Stage 1: Build the React Application
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Serve using hardened Nginx
FROM nginx:alpine

# Remove default configuration and public files
RUN rm -rf /etc/nginx/conf.d/* /usr/share/nginx/html/*

# Copy hardened nginx configuration and compiled assets
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /usr/share/nginx/html

# Grant ownership of web root and temp directories to non-root nginx user
RUN chown -R nginx:nginx /usr/share/nginx/html /var/cache/nginx /tmp && \
    chmod -R 755 /usr/share/nginx/html

# Run as non-root user for container security
USER nginx

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:8080/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
