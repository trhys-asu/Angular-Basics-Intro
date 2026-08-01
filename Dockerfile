# Build the Angular App
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx ng build --configuration production --base-href /

# Serve the built files
FROM nginx:alpine
COPY --from=build /app/dist/learn-angular-basics/browser /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

#don't forget docker ignore
