FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json and lock files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm ci

# Copy full source
COPY . .

# Build the Vite application for production
RUN npm run build

# Production server stage
FROM nginx:alpine

# Copy built assets to Nginx html folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port (default for Nginx is 80, we can map however we want via compose)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
