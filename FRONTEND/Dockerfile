# --- ETAPA 1: Compilación de React ---
# Cambiamos "node:18-alpine" por "node:20-alpine" 👈 ¡Aquí está el truco!
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# --- ETAPA 2: Servidor de Producción con Nginx ---
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]