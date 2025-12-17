const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { validateBooking } = require('../middleware/validation');
const auth = require('../middleware/auth');

// Public routes

// Book appointment
router.post('/', validateBooking, bookingController.createBooking);
// Get all bookings (admin/beautician)
router.get('/', auth, bookingController.getAllBookings);
// Get booking by ID
router.get('/:id', auth, bookingController.getBookingById);
// Reschedule appointment (client)
router.put('/:id/reschedule', auth, bookingController.rescheduleBooking);
// Cancel appointment (client)
router.put('/:id/cancel', auth, bookingController.cancelBooking);
// Update booking status (admin/beautician)
router.put('/:id/status', auth, bookingController.updateBookingStatus);
// Delete booking (admin)
router.delete('/:id', auth, bookingController.deleteBooking);
// Beautician calendar view
router.get('/calendar/beautician/:beauticianId', auth, bookingController.getBeauticianCalendar);

module.exports = router;