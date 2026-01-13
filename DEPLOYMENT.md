# Deployment Guide - GenCreative AI Platform

## Prerequisites

- Node.js 18+
- MongoDB 7.0+
- Python 3.9+
- Docker & Docker Compose (optional)
- AWS Account (for S3 storage)

## Local Development Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd gencreative-ai-platform
```

### 2. Backend Setup
```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your configuration

# Start MongoDB
mongod

# Run backend
npm run server
```

### 3. Frontend Setup
```bash
cd client
npm install

# Configure environment
cp .env.example .env
# Edit .env with API URL

# Run frontend
npm run dev
```

### 4. AI Services Setup
```bash
cd ai-services

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env

# Run services
python run_all_services.py
```

## Docker Deployment

### Using Docker Compose

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Individual Container Build

```bash
# Build application
docker build -t gencreative-ai .

# Run container
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb://host:27017/gencreative \
  -e JWT_SECRET=your_secret \
  gencreative-ai
```

## Production Deployment

### AWS Deployment

#### 1. EC2 Setup
```bash
# Launch EC2 instance (Ubuntu 22.04)
# Install Docker
sudo apt update
sudo apt install docker.io docker-compose -y

# Clone repository
git clone <repository-url>
cd gencreative-ai-platform

# Configure environment
cp .env.example .env
# Edit with production values

# Start services
docker-compose up -d
```

#### 2. S3 Configuration
- Create S3 bucket for asset storage
- Configure IAM user with S3 access
- Add credentials to .env

#### 3. MongoDB Atlas
- Create MongoDB Atlas cluster
- Whitelist EC2 IP
- Update MONGODB_URI in .env

#### 4. Domain & SSL
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com
```

### DigitalOcean Deployment

```bash
# Create Droplet (Ubuntu 22.04, 4GB RAM minimum)
# SSH into droplet
ssh root@your-droplet-ip

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Clone and deploy
git clone <repository-url>
cd gencreative-ai-platform
docker-compose up -d
```

### Kubernetes Deployment

```yaml
# k8s/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: gencreative-ai
spec:
  replicas: 3
  selector:
    matchLabels:
      app: gencreative-ai
  template:
    metadata:
      labels:
        app: gencreative-ai
    spec:
      containers:
      - name: app
        image: gencreative-ai:latest
        ports:
        - containerPort: 5000
        env:
        - name: MONGODB_URI
          valueFrom:
            secretKeyRef:
              name: app-secrets
              key: mongodb-uri
```

## Environment Variables

### Backend (.env)
```bash
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://...
JWT_SECRET=your_secret_key
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_BUCKET_NAME=...
```

### Frontend (client/.env)
```bash
VITE_API_URL=https://api.yourdomain.com/api
```

### AI Services (ai-services/.env)
```bash
USE_GPU=true
HF_TOKEN=your_huggingface_token
AWS_ACCESS_KEY_ID=...
```

## Monitoring & Logging

### Application Logs
```bash
# Docker logs
docker-compose logs -f app

# PM2 logs (if using PM2)
pm2 logs
```

### Health Checks
- Backend: `http://your-domain/health`
- AI Services: `http://your-domain:8001/health`

### Monitoring Tools
- Prometheus + Grafana
- AWS CloudWatch
- DataDog
- New Relic

## Backup Strategy

### Database Backup
```bash
# MongoDB backup
mongodump --uri="mongodb://..." --out=/backup/$(date +%Y%m%d)

# Automated backup script
0 2 * * * /usr/local/bin/backup-mongodb.sh
```

### Asset Backup
- S3 versioning enabled
- Cross-region replication
- Lifecycle policies

## Scaling

### Horizontal Scaling
- Load balancer (Nginx/AWS ALB)
- Multiple app instances
- Redis for session management

### Vertical Scaling
- Increase server resources
- Optimize database queries
- CDN for static assets

## Security Checklist

- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Database authentication enabled
- [ ] API rate limiting configured
- [ ] CORS properly configured
- [ ] Input validation implemented
- [ ] File upload restrictions
- [ ] Regular security updates

## Troubleshooting

### Common Issues

**MongoDB Connection Failed**
```bash
# Check MongoDB status
sudo systemctl status mongod

# Check connection string
echo $MONGODB_URI
```

**Port Already in Use**
```bash
# Find process using port
lsof -i :5000

# Kill process
kill -9 <PID>
```

**Docker Build Fails**
```bash
# Clear Docker cache
docker system prune -a

# Rebuild
docker-compose build --no-cache
```

## Performance Optimization

1. Enable gzip compression
2. Implement caching (Redis)
3. Optimize images (CDN)
4. Database indexing
5. Code splitting (frontend)
6. Lazy loading
7. API response caching

## Support

For deployment issues:
- Check logs first
- Review environment variables
- Verify network connectivity
- Check service health endpoints

## Updates & Maintenance

```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
docker-compose down
docker-compose build
docker-compose up -d

# Database migrations (if any)
npm run migrate
```
