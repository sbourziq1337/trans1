FROM node:20-bullseye-slim

WORKDIR /app

# Install build dependencies for native modules
RUN apt-get update && apt-get install -y \
    build-essential \
    python3 \
    && rm -rf /var/lib/apt/lists/*

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the app


EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"] 