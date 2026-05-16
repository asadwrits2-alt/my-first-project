# Deployment Guide

## Deploying School Management System

### Prerequisites
- Git account (GitHub, GitLab, etc.)
- Cloud hosting account (Heroku, AWS, DigitalOcean, etc.)
- MongoDB Atlas account (for cloud database)
- Twilio account (for WhatsApp)

## Backend Deployment (Heroku)

### Step 1: Prepare Backend for Deployment

1. Create `Procfile` in backend directory:
```
web: node server.js
```

2. Update `package.json` scripts:
```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js",
  "seed": "node seed.js"
}
```

### Step 2: Set Up MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `.env` with MongoDB Atlas URI

### Step 3: Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set TWILIO_ACCOUNT_SID=your_twilio_sid
heroku config:set TWILIO_AUTH_TOKEN=your_twilio_token
heroku config:set TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890

# Deploy
git push heroku main

# Seed database
heroku run npm run seed
```

Backend will be available at: `https://your-app-name.herokuapp.com`

## Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

1. Update `.env` with production API URL:
```
REACT_APP_API_URL=https://your-app-name.herokuapp.com/api
```

2. Build the app:
```bash
npm run build
```

### Step 2: Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# REACT_APP_API_URL=https://your-app-name.herokuapp.com/api
```

Frontend will be available at: `https://your-project.vercel.app`

## Alternative: AWS Deployment

### Backend on AWS EC2

1. Launch EC2 instance (Ubuntu)
2. Install Node.js and MongoDB
3. Clone repository
4. Install dependencies
5. Configure environment variables
6. Use PM2 for process management:
```bash
npm install -g pm2
pm2 start server.js
pm2 startup
pm2 save
```

### Frontend on AWS S3 + CloudFront

1. Build React app: `npm run build`
2. Upload `build` folder to S3
3. Create CloudFront distribution
4. Point domain to CloudFront

## Docker Deployment

### Create Dockerfile for Backend

```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

### Create docker-compose.yml

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:5
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/school-management
      - JWT_SECRET=your_secret
      - TWILIO_ACCOUNT_SID=your_sid
      - TWILIO_AUTH_TOKEN=your_token
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - REACT_APP_API_URL=http://localhost:5000/api

volumes:
  mongo_data:
```

### Deploy with Docker

```bash
docker-compose up -d
```

## Domain Configuration

### Update DNS Records

1. Point your domain to your hosting provider
2. Update API URL in frontend `.env`
3. Update CORS settings in backend

### SSL Certificate

- Heroku: Automatic
- AWS: Use AWS Certificate Manager
- Vercel: Automatic
- Self-hosted: Use Let's Encrypt

## Environment Variables Checklist

### Backend (.env)
- [ ] PORT
- [ ] MONGODB_URI
- [ ] JWT_SECRET
- [ ] JWT_EXPIRE
- [ ] TWILIO_ACCOUNT_SID
- [ ] TWILIO_AUTH_TOKEN
- [ ] TWILIO_WHATSAPP_NUMBER
- [ ] NODE_ENV=production

### Frontend (.env)
- [ ] REACT_APP_API_URL

## Post-Deployment

1. Test all features
2. Verify WhatsApp integration
3. Monitor logs
4. Set up backups
5. Configure monitoring/alerts
6. Update documentation

## Monitoring & Maintenance

### Logging
```bash
# Heroku logs
heroku logs --tail

# AWS CloudWatch
# Check CloudWatch dashboard
```

### Backups
- MongoDB Atlas: Automatic backups
- Manual backups: `mongodump` and `mongorestore`

### Updates
```bash
# Update dependencies
npm update

# Security audit
npm audit
npm audit fix
```

## Troubleshooting Deployment

### Build Fails
- Check Node.js version compatibility
- Verify all dependencies are listed
- Check for environment variables

### Database Connection Issues
- Verify MongoDB URI
- Check IP whitelist in MongoDB Atlas
- Ensure database is running

### WhatsApp Not Working
- Verify Twilio credentials
- Check webhook URL is accessible
- Verify phone number format

## Performance Optimization

1. Enable gzip compression
2. Use CDN for static files
3. Optimize database queries
4. Implement caching
5. Monitor response times

## Security Checklist

- [ ] Change default passwords
- [ ] Enable HTTPS
- [ ] Set secure JWT secret
- [ ] Configure CORS properly
- [ ] Use environment variables
- [ ] Enable rate limiting
- [ ] Regular security audits
- [ ] Keep dependencies updated

---

For more help, refer to the main README.md
