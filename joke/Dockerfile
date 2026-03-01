FROM node:18
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the app including seed data
COPY . .

# Expose port
EXPOSE 3000

# Start the app (seed script will run on startup if needed)
CMD ["node", "app.js"]