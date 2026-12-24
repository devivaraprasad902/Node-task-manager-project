# Lightweight official Node.js image
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Install dependencies first to improve build caching
COPY package*.json ./
RUN npm install --omit=dev

# Copy application source
COPY . .

# The app listens on port 3000
ENV PORT=3000
EXPOSE 3000

# Run as the non-root node user
USER node

CMD ["npm", "start"]
