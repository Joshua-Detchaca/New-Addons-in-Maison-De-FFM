const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');

// Public endpoints needed by Services page
router.get('/', serviceController.getAllServices);
router.get('/:id', serviceController.getServiceById);


// Admin endpoints for service management
router.post('/', serviceController.createService);
router.put('/:id', serviceController.updateService);
router.delete('/:id', serviceController.deleteService);

module.exports = router;
