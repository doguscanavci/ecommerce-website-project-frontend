# 1. aşama: uygulamayı derle.
# Vite 8 en az Node ^20.19 || >=22.12 istiyor; bu yüzden node:22.
FROM node:22-alpine AS build
WORKDIR /app

# Önce sadece bağımlılık dosyalarını kopyalayıp npm ci çalıştırıyoruz:
# kaynak kod değişse bile package*.json değişmedikçe bu katman cache'ten gelir.
# npm ci, package-lock.json'a birebir uyar (tekrarlanabilir kurulum).
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# API adresi derleme anında JS paketine gömülür (runtime'da değiştirilemez).
# Varsayılan Render adresi: ARG verilmezse canlı backend kullanılsın.
# Varsayılansız bir ARG boş string olur, Vite boş değeri de "tanımlı" sayar
# ve kod 'http://localhost:8080'e düşerdi; varsayılan bunu önler.
# Yerel backend için: --build-arg VITE_API_BASE_URL=http://localhost:8080
ARG VITE_API_BASE_URL=https://ecommerce-website-project-backend.onrender.com
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
RUN npm run build

# 2. aşama: sadece derlenmiş statik dosyaları nginx ile sun.
# Node ve node_modules son image'a girmez, image küçük kalır.
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
