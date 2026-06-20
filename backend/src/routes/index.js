const express = require('express');
const router = express.Router();

// HEALTH ROUTES - for monitoring and testing

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    message: 'Playlist Sync API is running'
  });
});

// VERSION ROUTE - to check API version and basic info

router.get('/version', (req, res) => {
  res.json({
    version: '1.0.0',
    name: 'Playlist Sync API',
    platform: 'Node.js'
  });
});

// ECHO ROUTE - for testing

router.post('/echo', (req, res) => {
  res.json({
    message: 'Echo received!',
    receivedData: req.body,
    timestamp: new Date().toISOString()
  });
});

// PLACEHOLDER ROUTES - to be implemented in future weeks

// Spotify auth placeholder
router.get('/auth/spotify', (req, res) => {
  res.json({ 
    message: 'Spotify auth endpoint - coming Later',
    status: 'placeholder'
  });
});

// YouTube auth placeholder
router.get('/auth/youtube', (req, res) => {
  res.json({ 
    message: 'YouTube auth endpoint - coming Later',
    status: 'placeholder'
  });
});

// Sync placeholder
router.post('/sync', (req, res) => {
  res.json({ 
    message: 'Sync endpoint - coming later',
    status: 'placeholder'
  });
});

module.exports = router;