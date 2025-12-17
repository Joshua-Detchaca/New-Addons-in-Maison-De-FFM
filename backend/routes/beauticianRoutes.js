
// Get all beauticians' real-time locations (admin/dispatch)
router.get('/locations/all', beauticianController.getAllLocations);
const express = require('express');
const router = express.Router();
const beauticianController = require('../controllers/beauticianController');

// Public routes
router.get('/', beauticianController.getAllBeauticians);
router.get('/:id', beauticianController.getBeauticianById);


// Update beautician profile (certifications, skills, availability)
router.put('/:id/profile', beauticianController.updateBeauticianProfile);
// Update real-time location
router.put('/:id/location', beauticianController.updateLocation);
// Log safety check/report
router.put('/:id/safety', beauticianController.logSafetyCheck);

module.exports = router;
