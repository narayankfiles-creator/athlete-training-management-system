const express = require('express');
const { body, validationResult } = require('express-validator');
const { getDB, ObjectId } = require('../config/database');
const logger = require('../config/logger');

const router = express.Router();

// Validation middleware
const validateAthlete = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('sport').trim().notEmpty().withMessage('Sport is required'),
  body('age').isInt({ min: 1, max: 120 }).withMessage('Valid age is required'),
];

// Create athlete
router.post('/', validateAthlete, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const db = getDB();
    const { name, email, sport, age } = req.body;

    // Check if athlete already exists
    const existing = await db.collection('athletes').findOne({ email });
    if (existing) {
      logger.warn('Athlete registration attempted with existing email:', email);
      return res.status(409).json({ message: 'Athlete with this email already exists' });
    }

    const athlete = {
      name,
      email,
      sport,
      age,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('athletes').insertOne(athlete);
    logger.info('New athlete created:', email);

    res.status(201).json({
      _id: result.insertedId,
      ...athlete
    });
  } catch (error) {
    logger.error('Error creating athlete:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all athletes
router.get('/', async (req, res) => {
  try {
    const db = getDB();
    const { page = 1, limit = 10 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const athletes = await db.collection('athletes')
      .find({})
      .skip(skip)
      .limit(parseInt(limit))
      .toArray();

    const total = await db.collection('athletes').countDocuments();

    res.json({
      athletes,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    logger.error('Error fetching athletes:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get athlete by ID
router.get('/:id', async (req, res) => {
  try {
    const db = getDB();
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid athlete ID' });
    }

    const athlete = await db.collection('athletes').findOne({ _id: new ObjectId(id) });

    if (!athlete) {
      return res.status(404).json({ message: 'Athlete not found' });
    }

    res.json(athlete);
  } catch (error) {
    logger.error('Error fetching athlete:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update athlete
router.put('/:id', async (req, res) => {
  try {
    const db = getDB();
    const { id } = req.params;
    const { name, email, sport, age } = req.body;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid athlete ID' });
    }

    const updateData = {
      ...(name && { name }),
      ...(email && { email }),
      ...(sport && { sport }),
      ...(age && { age }),
      updatedAt: new Date()
    };

    const result = await db.collection('athletes').findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );

    if (!result.value) {
      return res.status(404).json({ message: 'Athlete not found' });
    }

    logger.info('Athlete updated:', id);
    res.json(result.value);
  } catch (error) {
    logger.error('Error updating athlete:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete athlete
router.delete('/:id', async (req, res) => {
  try {
    const db = getDB();
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid athlete ID' });
    }

    const result = await db.collection('athletes').deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Athlete not found' });
    }

    // Also delete associated training sessions
    await db.collection('training_sessions').deleteMany({ athlete_id: id });

    logger.info('Athlete deleted:', id);
    res.json({ message: 'Athlete deleted successfully' });
  } catch (error) {
    logger.error('Error deleting athlete:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
