# Stage 1: Build (Install dependencies)
FROM node:20 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# Stage 2: Production
FROM node:20-slim
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app ./
RUN node seed.js
EXPOSE 5000
CMD ["node", "server.js"]