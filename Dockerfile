FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code (will be overridden by volume mount)
COPY . .

# Create uploads directory
RUN mkdir -p /app/uploads

# Expose application and debug ports
EXPOSE 3001 9229

# Start NestJS in development mode with hot reload
CMD ["npm", "run", "start:dev"]
