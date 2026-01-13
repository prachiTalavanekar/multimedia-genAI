# System Architecture - GenCreative AI Platform

## Overview

GenCreative AI is a full-stack multi-modal content generation platform built with a microservices architecture.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  React.js + Vite + Tailwind CSS (JavaScript)        │   │
│  │  - Landing Page                                      │   │
│  │  - Authentication (Login/Register)                   │   │
│  │  - Dashboard (Admin/Seller)                          │   │
│  │  - Product Management                                │   │
│  │  - AI Studio                                         │   │
│  │  - Asset Library                                     │   │
│  │  - Analytics Dashboard                               │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓ HTTP/REST
┌─────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Node.js + Express.js (JavaScript)                   │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  API Routes                                    │  │   │
│  │  │  - /api/auth     - Authentication             │  │   │
│  │  │  - /api/products - Product Management         │  │   │
│  │  │  - /api/ai       - AI Job Management          │  │   │
│  │  │  - /api/assets   - Asset Management           │  │   │
│  │  │  - /api/analytics- Analytics                  │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  Middleware                                    │  │   │
│  │  │  - JWT Authentication                          │  │   │
│  │  │  - Role-based Authorization                    │  │   │
│  │  │  - File Upload (Multer)                        │  │   │
│  │  │  - Error Handling                              │  │   │
│  │  │  - Rate Limiting                               │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  Controllers                                   │  │   │
│  │  │  - Auth Controller                             │  │   │
│  │  │  - Product Controller                          │  │   │
│  │  │  - AI Controller                               │  │   │
│  │  │  - Asset Controller                            │  │   │
│  │  │  - Analytics Controller                        │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓ Mongoose ODM
┌─────────────────────────────────────────────────────────────┐
│                       DATABASE LAYER                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  MongoDB                                             │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  Collections                                   │  │   │
│  │  │  - users        - User accounts & settings     │  │   │
│  │  │  - products     - Product catalog              │  │   │
│  │  │  - assets       - Generated assets             │  │   │
│  │  │  - aijobs       - AI processing jobs           │  │   │
│  │  │  - analytics    - Performance metrics          │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓ HTTP/REST
┌─────────────────────────────────────────────────────────────┐
│                    AI SERVICES LAYER (Python)                │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Microservices (FastAPI)                             │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  1. Image Enhancement (Port 8001)             │  │   │
│  │  │     - Super-resolution                         │  │   │
│  │  │     - Color correction                         │  │   │
│  │  │     - Quality improvement                      │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  2. Background Generation (Port 8002)         │  │   │
│  │  │     - Stable Diffusion                         │  │   │
│  │  │     - ControlNet                               │  │   │
│  │  │     - Inpainting                               │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  3. Text-to-Image (Port 8003)                 │  │   │
│  │  │     - SDXL                                     │  │   │
│  │  │     - Custom fine-tuned models                 │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  4. Image-to-Video (Port 8004)                │  │   │
│  │  │     - AnimateDiff                              │  │   │
│  │  │     - Motion models                            │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  5. Text-to-Video (Port 8005)                 │  │   │
│  │  │     - ModelScope                               │  │   │
│  │  │     - Zeroscope                                │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  6. Voice-over & Music (Port 8006)            │  │   │
│  │  │     - TTS models                               │  │   │
│  │  │     - Music generation                         │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  7. 3D Visualization (Port 8007)              │  │   │
│  │  │     - NeRF                                     │  │   │
│  │  │     - 3D reconstruction                        │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │  8. Analytics & Prediction (Port 8008)        │  │   │
│  │  │     - Performance prediction                   │  │   │
│  │  │     - CTR estimation                           │  │   │
│  │  │     - Engagement analysis                      │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓ S3 API
┌─────────────────────────────────────────────────────────────┐
│                       STORAGE LAYER                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  AWS S3 / Cloud Storage                              │   │
│  │  - Original product images                           │   │
│  │  - AI-generated assets                               │   │
│  │  - 3D models                                         │   │
│  │  - Videos                                            │   │
│  │  - Audio files                                       │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Frontend
- **Framework**: React.js 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Language**: JavaScript (JSX)
- **State Management**: Context API
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **UI Components**: Custom components
- **Charts**: Recharts
- **File Upload**: React Dropzone
- **Notifications**: React Hot Toast

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: JavaScript (ES Modules)
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **File Upload**: Multer
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Morgan

### Database
- **Primary DB**: MongoDB 7.0
- **ODM**: Mongoose
- **Indexing**: Optimized queries with indexes
- **Schema**: Flexible document structure

### AI Services
- **Framework**: FastAPI
- **Language**: Python 3.9+
- **ML Libraries**: PyTorch, Diffusers, Transformers
- **Image Processing**: Pillow, OpenCV
- **Video Processing**: MoviePy, ImageIO
- **3D Processing**: Trimesh, PyMeshLab
- **Audio**: TTS, Pydub

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Docker Compose / Kubernetes
- **Reverse Proxy**: Nginx
- **Cloud Storage**: AWS S3
- **CDN**: CloudFront (optional)
- **Monitoring**: Prometheus + Grafana

## Data Flow

### 1. User Authentication Flow
```
User → Login Form → POST /api/auth/login → Verify Credentials
→ Generate JWT → Return Token → Store in LocalStorage
→ Include in Authorization Header for subsequent requests
```

### 2. Product Upload Flow
```
User → Upload Form → POST /api/products → Create Product Document
→ Upload Images (Multer) → Store in S3 → Save URLs in MongoDB
→ Return Product Data → Display in UI
```

### 3. AI Generation Flow
```
User → AI Studio → Select AI Function → POST /api/ai/{function}
→ Create AIJob Document → Queue Job → Call Python AI Service
→ AI Service Processes → Upload Result to S3 → Update AIJob
→ Create Asset Document → Notify User → Display Result
```

### 4. Analytics Flow
```
System → Track Events → POST /api/analytics → Store Metrics
→ Aggregate Data → Generate Insights → Display Dashboard
→ AI Prediction Service → Return Recommendations
```

## Security Architecture

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin/Seller)
- Token expiration and refresh
- Password hashing with bcrypt

### API Security
- Rate limiting per IP
- Input validation and sanitization
- CORS configuration
- Helmet security headers
- File upload restrictions

### Data Security
- Encrypted connections (HTTPS)
- Environment variable management
- Secure cloud storage (S3 with IAM)
- Database authentication

## Scalability Considerations

### Horizontal Scaling
- Stateless backend (JWT)
- Load balancer distribution
- Multiple AI service instances
- Database replication

### Vertical Scaling
- Resource optimization
- Caching strategies (Redis)
- CDN for static assets
- Database indexing

### Performance Optimization
- Lazy loading (frontend)
- Code splitting
- Image optimization
- API response caching
- Database query optimization

## Monitoring & Logging

### Application Monitoring
- Health check endpoints
- Performance metrics
- Error tracking
- User analytics

### Infrastructure Monitoring
- Server resources (CPU, RAM, Disk)
- Network traffic
- Database performance
- AI service availability

### Logging Strategy
- Structured JSON logs
- Log levels (INFO, WARN, ERROR)
- Centralized log aggregation
- Log rotation

## Deployment Architecture

### Development
- Local MongoDB
- Local file storage
- Mock AI services
- Hot reload enabled

### Staging
- Cloud MongoDB (Atlas)
- S3 storage
- Real AI services
- SSL enabled

### Production
- Clustered MongoDB
- Multi-region S3
- Load-balanced AI services
- CDN integration
- Auto-scaling
- Backup & disaster recovery

## Future Enhancements

1. **Real-time Features**
   - WebSocket for live updates
   - Real-time collaboration

2. **Advanced AI**
   - Custom model training
   - Multi-language support
   - Advanced analytics

3. **Integration**
   - E-commerce platform APIs
   - Social media publishing
   - Payment gateways

4. **Mobile App**
   - React Native app
   - Mobile-optimized AI

5. **Enterprise Features**
   - Team collaboration
   - Advanced permissions
   - White-labeling
