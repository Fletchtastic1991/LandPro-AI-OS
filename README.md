# LandPro

Monorepo for LandPro system.

## Structure
- apps/web → React frontend
- backend → FastAPI backend

## Run frontend
cd apps/web
npm install
npm run dev

## Run backend
cd backend
uvicorn main:app --reload