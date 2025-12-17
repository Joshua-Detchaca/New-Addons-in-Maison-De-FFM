const express = require('express');
const router = express.Router();
const safetyReportController = require('../controllers/safetyReportController');

router.get('/', safetyReportController.getAllReports);
router.post('/', safetyReportController.addReport);

module.exports = router;
