# Deployment Guide

This guide covers deploying your Circle Community Authentication App to production.

## Table of Contents

1. [Vercel Deployment (Recommended)](#vercel-deployment)
2. [Netlify + Backend API](#netlify--backend-api)
3. [AWS Deployment](#aws-deployment)
4. [Docker Deployment](#docker-deployment)
5. [Environment Variables](#environment-variables)

---

## Vercel Deployment (Recommended)

Vercel provides the easiest deployment with serverless functions for both frontend and backend.

### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

### Step 2: Convert Backend to Serverless Function

Create `api/verify-member.js` (Vercel Serverless Function):

```javascript
// This file is already created as api/verify-member.ts
// Vercel will automatically detect and deploy it
```

### Step 3: Configure Vercel

Create `vercel.json` in root:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### Step 4: Add Environment Variables

In Vercel Dashboard:

1. Go to Project Settings → Environment Variables
2. Add:
   - `CIRCLE_API_TOKEN`
   - `VITE_GOOGLE_CLIENT_ID`
   - `VITE_CIRCLE_API_URL`
   - `VITE_API_URL` (set to your Vercel domain)

### Step 5: Deploy

```bash
vercel --prod
```

### Update Google OAuth Settings

Add your Vercel domain to authorized origins:
- `https://your-app.vercel.app`

---

## Netlify + Backend API

### Frontend Deployment on Netlify

#### Step 1: Build Configuration

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "https://your-backend-api.com/api/:splat"
  status = 200
  force = true

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### Step 2: Deploy

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Backend Deployment Options

**Option A: Railway**

1. Go to [Railway.app](https://railway.app)
2. Create new project from GitHub repo
3. Select the `api` folder as root directory
4. Add environment variables
5. Deploy

**Option B: Render**

1. Go to [Render.com](https://render.com)
2. Create new Web Service
3. Connect your repository
4. Set build command: `cd api && npm install && npm run build`
5. Set start command: `cd api && npm start`
6. Add environment variables
7. Deploy

---

## AWS Deployment

### Frontend: S3 + CloudFront

#### Step 1: Build the App

```bash
npm run build
```

#### Step 2: Create S3 Bucket

```bash
aws s3 mb s3://circle-auth-app
aws s3 website s3://circle-auth-app --index-document index.html
```

#### Step 3: Upload Build

```bash
aws s3 sync dist/ s3://circle-auth-app --acl public-read
```

#### Step 4: Create CloudFront Distribution

```bash
# Use AWS Console to create CloudFront distribution
# Point origin to S3 bucket
# Enable HTTPS
```

### Backend: AWS Lambda + API Gateway

#### Step 1: Install Serverless Framework

```bash
npm i -g serverless
```

#### Step 2: Create `serverless.yml`

```yaml
service: circle-auth-api

provider:
  name: aws
  runtime: nodejs18.x
  region: us-east-1
  environment:
    CIRCLE_API_TOKEN: ${env:CIRCLE_API_TOKEN}

functions:
  verifyMember:
    handler: api/verify-member.default
    events:
      - http:
          path: api/verify-member
          method: post
          cors: true
```

#### Step 3: Deploy

```bash
serverless deploy
```

---

## Docker Deployment

### Step 1: Create Dockerfile

Create `Dockerfile` in root:

```dockerfile
# Multi-stage build
FROM node:18-alpine AS builder

# Build frontend
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Build backend
WORKDIR /app/api
COPY api/package*.json ./
RUN npm install
COPY api/ .
RUN npm run build

# Production image
FROM node:18-alpine

WORKDIR /app

# Copy backend
COPY --from=builder /app/api/dist ./api/dist
COPY --from=builder /app/api/node_modules ./api/node_modules
COPY --from=builder /app/api/package.json ./api/

# Copy frontend build
COPY --from=builder /app/dist ./dist

# Install serve for frontend
RUN npm install -g serve concurrently

EXPOSE 3001 5173

# Start both frontend and backend
CMD ["sh", "-c", "cd api && node dist/server.js & serve -s dist -l 5173"]
```

### Step 2: Create docker-compose.yml

```yaml
version: '3.8'

services:
  circle-auth-app:
    build: .
    ports:
      - "3001:3001"
      - "5173:5173"
    environment:
      - CIRCLE_API_TOKEN=${CIRCLE_API_TOKEN}
      - VITE_GOOGLE_CLIENT_ID=${VITE_GOOGLE_CLIENT_ID}
      - VITE_API_URL=http://localhost:3001
    env_file:
      - .env
```

### Step 3: Build and Run

```bash
docker-compose up -d
```

### Deploy to Docker Hub

```bash
docker build -t yourusername/circle-auth-app .
docker push yourusername/circle-auth-app
```

---

## Environment Variables

### Production Environment Variables

Create `.env.production`:

```env
# Production Circle API
VITE_CIRCLE_API_URL=https://app.circle.so/api/v1/headless/auth_token
CIRCLE_API_TOKEN=your_production_circle_token

# Production Google OAuth
VITE_GOOGLE_CLIENT_ID=your_production_google_client_id

# Production API URL
VITE_API_URL=https://api.your-domain.com

# Node environment
NODE_ENV=production
```

### Setting Environment Variables by Platform

**Vercel:**
```bash
vercel env add CIRCLE_API_TOKEN
```

**Netlify:**
```bash
netlify env:set CIRCLE_API_TOKEN your_token
```

**Heroku:**
```bash
heroku config:set CIRCLE_API_TOKEN=your_token
```

**AWS Lambda:**
```bash
# Set in serverless.yml or AWS Console
```

**Docker:**
```bash
# Use .env file or docker run -e
docker run -e CIRCLE_API_TOKEN=your_token ...
```

---

## Post-Deployment Checklist

- [ ] Update Google OAuth authorized origins with production domain
- [ ] Verify Circle API token is correctly set
- [ ] Test email authentication flow
- [ ] Test Google Sign-In flow
- [ ] Check CORS configuration
- [ ] Enable HTTPS/SSL
- [ ] Set up monitoring and error tracking
- [ ] Configure CDN (if not using Vercel/Netlify)
- [ ] Set up custom domain
- [ ] Test protected routes
- [ ] Verify session persistence
- [ ] Check mobile responsiveness
- [ ] Run security audit
- [ ] Set up backup/disaster recovery
- [ ] Configure rate limiting
- [ ] Enable logging

---

## Monitoring and Maintenance

### Recommended Tools

- **Error Tracking**: Sentry, LogRocket
- **Analytics**: Google Analytics, Plausible
- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Performance**: Lighthouse, WebPageTest

### Log Monitoring

Add logging to your backend API:

```typescript
// In api/server.ts
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});
```

---

## Troubleshooting Production Issues

### CORS Errors

Ensure your backend allows your production domain:

```typescript
// api/server.ts
app.use(cors({
  origin: ['https://your-production-domain.com'],
  credentials: true
}));
```

### Environment Variables Not Loading

- Check variable names match exactly (case-sensitive)
- Verify variables are set in deployment platform
- Rebuild/redeploy after adding variables
- Check build logs for errors

### Google OAuth Fails in Production

- Add production domain to authorized origins
- Use HTTPS (required by Google)
- Check Client ID matches production environment

---

## Rollback Strategy

### Vercel

```bash
vercel rollback
```

### Netlify

```bash
netlify rollback
```

### Docker

```bash
docker-compose down
docker-compose up -d --force-recreate
```

---

## Performance Optimization

- Enable gzip compression
- Implement CDN caching
- Optimize images
- Lazy load components
- Enable HTTP/2
- Minify assets
- Use production build
- Implement service workers

---

Need help? Check the main [README.md](README.md) or open an issue on GitHub.
