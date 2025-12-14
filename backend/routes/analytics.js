const express = require('express');
const { getDB, ObjectId } = require('../config/database');
const logger = require('../config/logger');

const router = express.Router();

// Get weekly training analytics for athlete
router.get('/athlete/:athlete_id/weekly', async (req, res) => {
  try {
    const db = getDB();
    const { athlete_id } = req.params;

    if (!ObjectId.isValid(athlete_id)) {
      return res.status(400).json({ message: 'Invalid athlete ID' });
    }

    // Get data from past 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const sessions = await db.collection('training_sessions')
      .find({
        athlete_id,
        date: { $gte: sevenDaysAgo }
      })
      .toArray();

    // Calculate metrics
    const totalTime = sessions.reduce((sum, s) => sum + (s.duration || 0), 0);
    const activityCounts = {};
    
    sessions.forEach(session => {
      activityCounts[session.activity_type] = (activityCounts[session.activity_type] || 0) + 1;
    });

    const mostFrequentActivity = Object.entries(activityCounts).length > 0
      ? Object.entries(activityCounts).reduce((a, b) => a[1] > b[1] ? a : b)[0]
      : null;

    res.json({
      athlete_id,
      period: 'weekly',
      totalTrainingTime: totalTime,
      totalSessions: sessions.length,
      activityBreakdown: activityCounts,
      mostFrequentActivity,
      sessions
    });
  } catch (error) {
    logger.error('Error fetching weekly analytics:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get monthly training analytics for athlete
router.get('/athlete/:athlete_id/monthly', async (req, res) => {
  try {
    const db = getDB();
    const { athlete_id } = req.params;

    if (!ObjectId.isValid(athlete_id)) {
      return res.status(400).json({ message: 'Invalid athlete ID' });
    }

    // Get data from past 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const sessions = await db.collection('training_sessions')
      .find({
        athlete_id,
        date: { $gte: thirtyDaysAgo }
      })
      .toArray();

    const totalTime = sessions.reduce((sum, s) => sum + (s.duration || 0), 0);
    const activityCounts = {};
    
    sessions.forEach(session => {
      activityCounts[session.activity_type] = (activityCounts[session.activity_type] || 0) + 1;
    });

    const avgSessionDuration = sessions.length > 0 
      ? Math.round(totalTime / sessions.length) 
      : 0;

    res.json({
      athlete_id,
      period: 'monthly',
      totalTrainingTime: totalTime,
      totalSessions: sessions.length,
      averageSessionDuration: avgSessionDuration,
      activityBreakdown: activityCounts,
      sessions
    });
  } catch (error) {
    logger.error('Error fetching monthly analytics:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get progress metrics (last 90 days split into 4 quarters)
router.get('/athlete/:athlete_id/progress', async (req, res) => {
  try {
    const db = getDB();
    const { athlete_id } = req.params;

    if (!ObjectId.isValid(athlete_id)) {
      return res.status(400).json({ message: 'Invalid athlete ID' });
    }

    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    const allSessions = await db.collection('training_sessions')
      .find({
        athlete_id,
        date: { $gte: ninetyDaysAgo }
      })
      .toArray();

    // Split into 4 quarters of ~22.5 days each
    const periods = [{
      name: 'Q1 (Past 90-67 days)',
      sessions: allSessions.filter(s => {
        const date = new Date(s.date);
        const daysAgo = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
        return daysAgo >= 67 && daysAgo < 90;
      })
    }, {
      name: 'Q2 (Past 67-45 days)',
      sessions: allSessions.filter(s => {
        const date = new Date(s.date);
        const daysAgo = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
        return daysAgo >= 45 && daysAgo < 67;
      })
    }, {
      name: 'Q3 (Past 45-22 days)',
      sessions: allSessions.filter(s => {
        const date = new Date(s.date);
        const daysAgo = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
        return daysAgo >= 22 && daysAgo < 45;
      })
    }, {
      name: 'Q4 (Past 22 days)',
      sessions: allSessions.filter(s => {
        const date = new Date(s.date);
        const daysAgo = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
        return daysAgo < 22;
      })
    }];

    const periodStats = periods.map(period => ({
      name: period.name,
      totalTime: period.sessions.reduce((sum, s) => sum + (s.duration || 0), 0),
      sessionCount: period.sessions.length,
      avgSessionDuration: period.sessions.length > 0
        ? Math.round(period.sessions.reduce((sum, s) => sum + (s.duration || 0), 0) / period.sessions.length)
        : 0
    }));

    res.json({
      athlete_id,
      periodStats,
      totalDataPoints: allSessions.length
    });
  } catch (error) {
    logger.error('Error fetching progress metrics:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get system-wide analytics
router.get('/system/overview', async (req, res) => {
  try {
    const db = getDB();

    const athleteCount = await db.collection('athletes').countDocuments();
    const sessionCount = await db.collection('training_sessions').countDocuments();

    const sessions = await db.collection('training_sessions').find({}).toArray();
    const totalTrainingTime = sessions.reduce((sum, s) => sum + (s.duration || 0), 0);

    const activityCounts = {};
    sessions.forEach(session => {
      activityCounts[session.activity_type] = (activityCounts[session.activity_type] || 0) + 1;
    });

    res.json({
      totalAthletes: athleteCount,
      totalSessions: sessionCount,
      totalTrainingTime,
      activityDistribution: activityCounts,
      avgSessionsPerAthlete: athleteCount > 0 ? Math.round(sessionCount / athleteCount) : 0
    });
  } catch (error) {
    logger.error('Error fetching system analytics:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
