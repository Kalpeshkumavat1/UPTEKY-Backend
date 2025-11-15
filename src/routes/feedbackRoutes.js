import express from 'express'
import {
  createFeedback,
  getAllFeedback,
  getStats
} from '../controllers/feedbackController.js'

const router = express.Router()

// POST /api/feedback - Create new feedback
router.post('/feedback', createFeedback)

// GET /api/feedback - Get all feedbacks
router.get('/feedback', getAllFeedback)

// GET /api/stats - Get statistics
router.get('/stats', getStats)

export default router

