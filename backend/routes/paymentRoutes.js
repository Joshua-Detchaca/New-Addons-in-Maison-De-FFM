const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const auth = require('../middleware/auth');

// Process payment
router.post('/', auth, paymentController.processPayment);
// Get all payments (admin/finance)
router.get('/', auth, paymentController.getAllPayments);
// Get invoice/receipt for a booking
router.get('/invoice/:bookingId', auth, paymentController.getInvoice);
// Get income summary (admin/finance)
router.get('/income/summary', auth, paymentController.getIncomeSummary);

module.exports = router;
