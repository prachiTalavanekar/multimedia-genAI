"""
Base service class for all AI microservices
Provides common functionality and interface
"""

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, Dict, Any
import logging
import time
from datetime import datetime

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

class JobRequest(BaseModel):
    """Standard job request format"""
    jobId: str
    inputData: Dict[str, Any]

class JobResponse(BaseModel):
    """Standard job response format"""
    success: bool
    url: Optional[str] = None
    type: Optional[str] = None
    format: Optional[str] = None
    size: Optional[int] = None
    metadata: Optional[Dict[str, Any]] = None
    error: Optional[str] = None

class BaseAIService:
    """Base class for AI services"""
    
    def __init__(self, service_name: str, port: int):
        self.service_name = service_name
        self.port = port
        self.app = FastAPI(title=service_name)
        self.logger = logging.getLogger(service_name)
        
        # Setup routes
        self.setup_routes()
    
    def setup_routes(self):
        """Setup common routes"""
        
        @self.app.get("/health")
        async def health_check():
            return {
                "status": "healthy",
                "service": self.service_name,
                "timestamp": datetime.now().isoformat()
            }
        
        @self.app.get("/metrics")
        async def metrics():
            return {
                "service": self.service_name,
                "uptime": "N/A",  # Implement actual uptime tracking
                "requests_processed": 0  # Implement actual metrics
            }
    
    def process_job(self, job_request: JobRequest) -> JobResponse:
        """
        Process AI job - to be implemented by child classes
        """
        raise NotImplementedError("Child class must implement process_job method")
    
    def validate_input(self, input_data: Dict[str, Any]) -> bool:
        """
        Validate input data - to be implemented by child classes
        """
        return True
    
    def upload_result(self, file_path: str) -> str:
        """
        Upload result to cloud storage
        Returns URL of uploaded file
        """
        # Implement S3/GCS upload logic
        # For now, return local path
        return f"/results/{file_path}"
    
    def run(self):
        """Run the service"""
        import uvicorn
        self.logger.info(f"Starting {self.service_name} on port {self.port}")
        uvicorn.run(self.app, host="0.0.0.0", port=self.port)
