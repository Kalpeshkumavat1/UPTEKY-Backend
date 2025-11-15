# Backend API - Feedback Management Dashboard

Node.js + Express.js backend API for the Feedback Management Dashboard.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/feedback-db
PORT=5000
NODE_ENV=development
```

3. Start server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

- `POST /api/feedback` - Submit feedback
- `GET /api/feedback` - Get all feedbacks
- `GET /api/stats` - Get analytics statistics
- `GET /health` - Health check

## Deployment

See main README.md for deployment instructions to Render or Railway.

