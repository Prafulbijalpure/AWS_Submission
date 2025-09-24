# MyApp Submission

This project contains:

1. **Backend** - Flask API with Gunicorn
2. **Frontend** - Express.js app
3. **Dockerized** for deployment to ECS/ECR

## Steps to run

### Backend
cd backend
docker build -t backend .
docker run -p 8000:8000 backend

### Frontend
cd frontend
docker build -t frontend .
docker run -p 3000:3000 -e BACKEND_URL=http://<BACKEND_IP>:8000 frontend
