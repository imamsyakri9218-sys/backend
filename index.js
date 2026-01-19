const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// MIDDLEWARE
app.use(cors({
  origin: "http://localhost:5174",
  credentials: true,
}));
app.use(express.json());

// ROUTES
const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

app.use("/auth", authRoutes);
app.use("/booking", bookingRoutes);

// TEST ROOT
app.get("/", (req, res) => {
  res.send("Backend OK");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
