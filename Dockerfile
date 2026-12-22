
# Official Playwright image with browsers and dependencies
FROM mcr.microsoft.com/playwright:v1.59.1-noble

# Set project working directory
WORKDIR /app

# Copy dependency files
COPY package.json package-lock.json ./

# Install exact dependencies
RUN npm ci

# Copy framework source code and configuration
COPY . .

# Default test execution command
CMD ["npx", "playwright", "test"]
