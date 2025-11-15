import Feedback from '../models/Feedback.js'

// Create new feedback
export const createFeedback = async (req, res) => {
  try {
    const { name, email, message, rating } = req.body

    // Validation
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Name is required' })
    }

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message is required' })
    }

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' })
    }

    const feedback = new Feedback({
      name: name.trim(),
      email: email ? email.trim() : '',
      message: message.trim(),
      rating: parseInt(rating)
    })

    const savedFeedback = await feedback.save()
    res.status(201).json({
      message: 'Feedback submitted successfully',
      feedback: savedFeedback
    })
  } catch (error) {
    console.error('Error creating feedback:', error)
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message })
    }
    res.status(500).json({ message: 'Failed to submit feedback' })
  }
}

// Get all feedbacks
export const getAllFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .sort({ createdAt: -1 })
      .lean()

    res.status(200).json(feedbacks)
  } catch (error) {
    console.error('Error fetching feedbacks:', error)
    res.status(500).json({ message: 'Failed to fetch feedbacks' })
  }
}

// Get statistics
export const getStats = async (req, res) => {
  try {
    const totalFeedbacks = await Feedback.countDocuments()

    if (totalFeedbacks === 0) {
      return res.status(200).json({
        totalFeedbacks: 0,
        averageRating: 0,
        positiveFeedbacks: 0,
        negativeFeedbacks: 0
      })
    }

    const stats = await Feedback.aggregate([
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating' },
          positiveFeedbacks: {
            $sum: { $cond: [{ $gte: ['$rating', 4] }, 1, 0] }
          },
          negativeFeedbacks: {
            $sum: { $cond: [{ $lte: ['$rating', 2] }, 1, 0] }
          }
        }
      }
    ])

    const result = stats[0] || {}

    res.status(200).json({
      totalFeedbacks,
      averageRating: result.averageRating || 0,
      positiveFeedbacks: result.positiveFeedbacks || 0,
      negativeFeedbacks: result.negativeFeedbacks || 0
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    res.status(500).json({ message: 'Failed to fetch statistics' })
  }
}

