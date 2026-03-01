# Use official Node.js image
FROM node:24

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy the rest of the app
COPY . .

# Expose port
EXPOSE 3200

# Start the app
CMD ["node", "app.js"]
