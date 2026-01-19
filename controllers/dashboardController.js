const Booking = require("../models/Booking");

// USER
exports.getBookingsByDate = async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil data booking" });
  }
};

exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: "Gagal menyimpan booking" });
  }
};

// ADMIN
exports.getAllBookings = async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
};
