FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY trading-system/package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY trading-system/ ./

# Build the Next.js application
RUN npm run build

# Expose port
EXPOSE 3000

# Set environment to production
ENV NODE_ENV=production

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (res) => {if (res.statusCode !== 200) throw new Error(res.statusCode)})"

# Start the application
CMD ["npm", "start"]
