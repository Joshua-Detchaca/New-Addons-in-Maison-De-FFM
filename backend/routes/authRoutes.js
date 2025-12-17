const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { auth } = require('../middleware/auth');

// Signup / Login for Auth pages
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', auth, authController.getCurrentUser);


// Update client profile
router.put('/me/profile', auth, authController.updateProfile);
// Update client preferences
router.put('/me/preferences', auth, authController.updatePreferences);
// Add feedback (review)
router.post('/me/feedback', auth, authController.addFeedback);

module.exports = router;
