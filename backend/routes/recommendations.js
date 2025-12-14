const express = require('express');
const { getDB, ObjectId } = require('../config/database');
const logger = require('../config/logger');

const router = express.Router();

const RECOMMENDATIONS = {
  running: {
    complementary: ['stretching', 'yoga'],
    reason: 'After running, stretching and yoga help with recovery and flexibility'
  },
  gym: {
    complementary: ['yoga', 'stretching'],
    reason: 'Combine strength training with flexibility and recovery exercises'
  },
  'cricket nets': {
    complementary: ['gym', 'running'],
    reason: 'Enhance cricket skills with strength training and cardiovascular conditioning'
  },
  swimming: {
    complementary: ['stretching', 'yoga'],
    reason: 'Swimming is great for cardio; add flexibility training for balance'
  },
  yoga: {
    complementary: ['running', 'cycling'],
    reason: 'Build endurance with cardio activities to complement flexibility work'
  },
  cycling: {
    complementary: ['stretching', 'gym'],
    reason: 'Combine cycling with strength training and flexibility exercises'
  },
  stretching: {
    complementary: ['gym', 'running'],
    reason: 'Balance flexibility work with strength training and cardio'
  }
};

// Get personalized recommendations for athlete
router.get('/:athlete_id', async (req, res) => {
  try {
    const db = getDB();
    const { athlete_id } = req.params;

    if (!ObjectId.isValid(athlete_id)) {
      return res.status(400).json({ message: 'Invalid athlete ID' });
    }

    // Get sessions from past 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const sessions = await db.collection('training_sessions')
      .find({
        athlete_id,
        date: { $gte: thirtyDaysAgo }
      })
      .toArray();

    if (sessions.length === 0) {
      return res.json({
        athlete_id,
        recommendations: [],
        message: 'No training data available. Start logging sessions to receive personalized recommendations.'
      });
    }

    // Count activity types
    const activityCounts = {};
    sessions.forEach(session => {
      activityCounts[session.activity_type] = (activityCounts[session.activity_type] || 0) + 1;
    });

    // Find most frequent activities
    const sortedActivities = Object.entries(activityCounts)
      .sort((a, b) => b[1] - a[1])
      .map(entry => entry[0]);

    // Generate recommendations based on most frequent activity
    const recommendations = [];
    const processedActivities = new Set();

    for (const activity of sortedActivities) {
      if (processedActivities.size >= 2) break; // Get recommendations for top 2 activities

      const recommendation = RECOMMENDATIONS[activity];
      if (recommendation) {
        recommendations.push({
          basedOn: activity,
          frequency: activityCounts[activity],
          suggestedActivities: recommendation.complementary,
          reason: recommendation.reason,
          priority: processedActivities.size === 0 ? 'high' : 'medium'
        });
        processedActivities.add(activity);
      }
    }

    // Add variety suggestion if athlete is doing same activity too much
    const maxFrequency = Math.max(...Object.values(activityCounts));
    if (maxFrequency > sessions.length / 2) {
      recommendations.push({
        basedOn: 'Training Variety',
        reason: 'Diversify your training to prevent overuse injuries and improve overall fitness',
        suggestedActivities: Object.keys(RECOMMENDATIONS).filter(
          activity => !activityCounts[activity] || activityCounts[activity] === 0
        ),
        priority: 'medium'
      });
    }

    res.json({
      athlete_id,
      totalSessions: sessions.length,
      activitySummary: activityCounts,
      recommendations: recommendations.length > 0 ? recommendations : [
        {
          basedOn: 'Getting Started',
          reason: 'Continue with your current routine and gradually introduce variety to your training',
          suggestedActivities: ['cycling', 'swimming', 'yoga'],
          priority: 'low'
        }
      ]
    });
  } catch (error) {
    logger.error('Error generating recommendations:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
