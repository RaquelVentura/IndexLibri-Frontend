FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci && cp package-lock.json node_modules/.lock
COPY . .
EXPOSE 5173
# Reinstala dependencias solo si cambió package-lock.json
CMD ["sh", "-c", "cmp -s package-lock.json node_modules/.lock || { npm ci && cp package-lock.json node_modules/.lock; }; exec npx vite --host 0.0.0.0"]
