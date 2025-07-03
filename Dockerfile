# 1. Base image
FROM node:22-alpine

# 2. Working directory
WORKDIR /app

# 3. Copy package.json only
COPY package*.json ./

# 4. Install
RUN npm install

# 5. Copy everything
COPY . .

# 6. Expose port
EXPOSE 3000

# 7. Default command
CMD ["npm", "run", "dev"]
