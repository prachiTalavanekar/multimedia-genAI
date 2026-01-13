# AI Services - Python Microservices

This directory contains Python-based AI microservices that handle all ML/AI operations for GenCreative AI platform.

## Services Overview

Each service runs independently and communicates with the Node.js backend via REST APIs.

### 1. Image Enhancement Service (Port 8001)
- **Endpoint**: `POST /enhance`
- **Function**: Improves image quality, color correction, lighting
- **Models**: Super-resolution, color enhancement
- **Input**: Image URL, enhancement type
- **Output**: Enhanced image URL

### 2. Background Generation Service (Port 8002)
- **Endpoint**: `POST /generate-background`
- **Function**: Generates lifestyle backgrounds for products
- **Models**: Stable Diffusion, ControlNet
- **Input**: Product image, style prompt
- **Output**: Image with new background

### 3. Text-to-Image Service (Port 8003)
- **Endpoint**: `POST /text-to-image`
- **Function**: Generates images from text descriptions
- **Models**: Stable Diffusion XL, DALL-E
- **Input**: Text prompt, style parameters
- **Output**: Generated image URL

### 4. Image-to-Video Service (Port 8004)
- **Endpoint**: `POST /image-to-video`
- **Function**: Converts static images to animated videos
- **Models**: AnimateDiff, Motion models
- **Input**: Image URL, animation type, duration
- **Output**: Video URL

### 5. Text-to-Video Service (Port 8005)
- **Endpoint**: `POST /text-to-video`
- **Function**: Generates videos from text descriptions
- **Models**: ModelScope, Zeroscope
- **Input**: Text prompt, duration, style
- **Output**: Video URL

### 6. Voice-over & Music Service (Port 8006)
- **Endpoint**: `POST /generate-audio`
- **Function**: Adds AI voice-over and background music
- **Models**: TTS models, Music generation
- **Input**: Script, voice type, music style
- **Output**: Audio URL

### 7. 3D Visualization Service (Port 8007)
- **Endpoint**: `POST /generate-3d`
- **Function**: Creates 3D models from 2D images
- **Models**: NeRF, 3D reconstruction
- **Input**: Product images (multiple angles preferred)
- **Output**: 3D model file (GLB/GLTF)

### 8. Analytics & Prediction Service (Port 8008)
- **Endpoint**: `POST /predict-performance`
- **Function**: Predicts engagement, CTR, and performance
- **Models**: Custom ML models, Computer Vision
- **Input**: Content URL, platform, target audience
- **Output**: Performance metrics and recommendations

## Setup Instructions

### Prerequisites
```bash
python 3.9+
pip
virtualenv (recommended)
```

### Installation

1. Create virtual environment:
```bash
cd ai-services
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Download required models:
```bash
python download_models.py
```

4. Configure environment:
```bash
cp .env.example .env
# Edit .env with your API keys and configurations
```

### Running Services

Run all services:
```bash
python run_all_services.py
```

Or run individual services:
```bash
python services/image_enhancement.py
python services/background_generation.py
# ... etc
```

## API Request Format

All services follow a standard request/response format:

### Request
```json
{
  "jobId": "unique-job-id",
  "inputData": {
    "sourceUrl": "https://example.com/image.jpg",
    "prompt": "professional lifestyle background",
    "parameters": {
      "style": "professional",
      "quality": "high"
    }
  }
}
```

### Response
```json
{
  "success": true,
  "url": "https://storage.example.com/result.jpg",
  "type": "image",
  "format": "jpg",
  "size": 2048576,
  "metadata": {
    "processingTime": 5.2,
    "model": "stable-diffusion-xl",
    "parameters": {}
  }
}
```

## Model Storage

Models are stored in:
- Local: `./models/`
- Cloud: S3/GCS (configured in .env)

## Performance Optimization

- GPU acceleration (CUDA/MPS)
- Model caching
- Batch processing
- Queue management with Celery/Redis

## Monitoring

- Health check endpoint: `GET /health`
- Metrics endpoint: `GET /metrics`
- Logging: Structured JSON logs

## Security

- API key authentication
- Rate limiting
- Input validation
- Secure file handling

## Scaling

Services can be scaled independently using:
- Docker containers
- Kubernetes
- Load balancers

## Development

To add a new AI service:

1. Create service file in `services/`
2. Implement standard API interface
3. Add to `run_all_services.py`
4. Update documentation
5. Add tests

## Testing

```bash
pytest tests/
```

## License

MIT
