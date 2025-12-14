const express = require('express');
const { body, validationResult } = require('express-validator');
const { getDB, ObjectId } = require('../config/database');
const logger = require('../config/logger');

const router = express.Router();

const ACTIVITY_TYPES = ['running', 'gym', 'cricket nets', 'swimming', 'yoga', 'cycling', 'stretching'];

// Validation middleware
const validateSession = [
  body('athlete_id').notEmpty().withMessage('Athlete ID is required'),
  body('activity_type').isIn(ACTIVITY_TYPES).withMessage(`Activity type must be one of: ${ACTIVITY_TYPES.join(', ')}`),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('duration').isInt({ min: 1 }).withMessage('Duration (minutes) must be a positive number'),
];

// Log training session
router.post('/', validateSession, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const db = getDB();
    const { athlete_id, activity_type, date, duration, repetitions, scores, notes } = req.body;

    // Verify athlete exists
    if (!ObjectId.isValid(athlete_id)) {
      return res.status(400).json({ message: 'Invalid athlete ID' });
    }

    const athlete = await db.collection('athletes').findOne({ _id: new ObjectId(athlete_id) });
    if (!athlete) {
      return res.status(404).json({ message: 'Athlete not found' });
    }

    const session = {
      athlete_id,
      activity_type,
      date: new Date(date),
      duration,
      repetitions: repetitions || null,
      scores: scores || null,
      notes: notes || '',
      createdAt: new Date()
    };

    const result = await db.collection('training_sessions').insertOne(session);
    logger.info(`Training session logged for athlete ${athlete_id}:`, activity_type);

    res.status(201).json({
      _id: result.insertedId,
      ...session
    });
  } catch (error) {
    logger.error('Error logging training session:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get training sessions for athlete
router.get('/athlete/:athlete_id', async (req, res) => {
  try {
    const db = getDB();
    const { athlete_id } = req.params;
    const { page = 1, limit = 20 } = req.query;

    if (!ObjectId.isValid(athlete_id)) {
      return res.status(400).json({ message: 'Invalid athlete ID' });
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sessions = await db.collection('training_sessions')
      .find({ athlete_id })
      .sort({ date: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .toArray();

    const total = await db.collection('training_sessions').countDocuments({ athlete_id });

    res.json({
      sessions,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    logger.error('Error fetching training sessions:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all training sessions
router.get('/', async (req, res) => {
  try {
    const db = getDB();
    const { page = 1, limit = 20 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sessions = await db.collection('training_sessions')
      .find({})
      .sort({ date: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .toArray();

    const total = await db.collection('training_sessions').countDocuments();

    res.json({
      sessions,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    logger.error('Error fetching training sessions:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update training session
router.put('/:id', async (req, res) => {
  try {
    const db = getDB();
    const { id } = req.params;
    const { activity_type, date, duration, repetitions, scores, notes } = req.body;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid session ID' });
    }

    const updateData = {
      ...(activity_type && { activity_type }),
      ...(date && { date: new Date(date) }),
      ...(duration && { duration }),
      ...(repetitions !== undefined && { repetitions }),
      ...(scores !== undefined && { scores }),
      ...(notes !== undefined && { notes })
    };

    const result = await db.collection('training_sessions').findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );

    if (!result.value) {
      return res.status(404).json({ message: 'Session not found' });
    }

    logger.info('Training session updated:', id);
    res.json(result.value);
  } catch (error) {
    logger.error('Error updating training session:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete training session
router.delete('/:id', async (req, res) => {
  try {
    const db = getDB();
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid session ID' });
    }

    const result = await db.collection('training_sessions').deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Session not found' });
    }

    logger.info('Training session deleted:', id);
    res.json({ message: 'Session deleted successfully' });
  } catch (error) {
    logger.error('Error deleting training session:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
