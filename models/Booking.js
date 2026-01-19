const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  nim: { type: String, required: true },
  fakultas: { type: String, required: true },
  tanggal: { type: String, required: true }, // yyyy-mm-dd
  jam: { type: String, required: true }       // HH:mm
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
