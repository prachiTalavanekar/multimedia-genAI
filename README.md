# GenCreative AI Platform

An Intelligent Multi-Modal Platform for Image, Video, and Advertisement Content Generation in E-Commerce

## 🚀 Features

- **AI Creative Branding Generator** - Transform product images into branded marketing creatives
- **Image Enhancement** - AI-powered image quality improvement
- **Background Generation** - Lifestyle background creation
- **Text-to-Image** - Generate images from text descriptions
- **Image-to-Video** - Convert static images to dynamic videos
- **Text-to-Animated Video** - Create animated videos from text
- **AI Voice-over & Music** - Add professional audio to content
- **3D Product Visualization** - Generate 3D product models
- **Performance Analytics** - Predict engagement and CTR

## 🛠️ Tech Stack

### Frontend
- React.js with Vite
- Tailwind CSS
- JavaScript (JSX)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication

### AI Services
- Python microservices (REST APIs)
- Integrated via HTTP

## 📦 Installation

### Prerequisites
- Node.js (v18+)
- MongoDB
- Python 3.9+ (for AI services)

### Setup

1. Clone the repository
```bash
git clone <repository-url>
cd gencreative-ai-platform
```

2. Install backend dependencies
```bash
npm install
```

3. Install frontend dependencies
```bash
cd client
npm install
cd ..
```

4. Configure environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. Start MongoDB
```bash
mongod
```

6. Start the application
```bash
npm run dev
```

The backend will run on http://localhost:5000
The frontend will run on http://localhost:5174

## 🏗️ Project Structure

```
gencreative-ai-platform/
├── client/                 # React frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── contexts/
│   │   ├── utils/
│   │   └── App.jsx
│   └── package.json
├── server/                 # Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   ├── services/
│   ├── utils/
│   └── server.js
├── ai-services/           # Python AI microservices
└── docker-compose.yml
```

## 🔐 Authentication

The platform uses JWT-based authentication with role-based access control:
- **Admin** - Full system access
- **Seller** - Product and content management

## 📊 API Documentation

### Auth Endpoints
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user

### Product Endpoints
- POST `/api/products` - Create product
- GET `/api/products` - Get all products
- GET `/api/products/:id` - Get single product
- PUT `/api/products/:id` - Update product
- DELETE `/api/products/:id` - Delete product

### AI Generation Endpoints
- POST `/api/ai/enhance-image` - Enhance product image
- POST `/api/ai/generate-background` - Generate lifestyle background
- POST `/api/ai/text-to-image` - Generate image from text
- POST `/api/ai/image-to-video` - Convert image to video
- POST `/api/ai/text-to-video` - Generate video from text
- POST `/api/ai/generate-3d` - Create 3D visualization
- POST `/api/ai/predict-performance` - Analyze content performance

## 🐳 Docker Deployment

```bash
docker-compose up -d
```

## 📝 License

MIT License
