const bookingService = require("../services/booking.service");

// USER CREATE BOOKING
exports.createBooking = async (req, res) => {
  try {
    const booking = await bookingService.create({
      userId: req.user.id,
      ...req.body,
    });

    res.status(201).json({
      message: "Booking created",
      data: booking,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// USER / ADMIN GET
exports.getBookings = async (req, res) => {
  try {
    const bookings = await bookingService.getAll();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
