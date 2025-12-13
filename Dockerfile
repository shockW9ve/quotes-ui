# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# production build (SSR files will be generated too, but we'll serve the browser build statically)
RUN npm run build -- --configuration production --prerender=false

# Serve stage (pure static SPA)
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/quotes-ui/browser /usr/share/nginx/html
EXPOSE 80
