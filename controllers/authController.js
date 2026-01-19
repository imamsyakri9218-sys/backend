const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    console.log("LOGIN BODY:", req.body);

    const { email, password } = req.body;

    if (email !== "admin@email.com" || password !== "passwordadmin") {
      return res.status(401).json({
        message: "Email atau password salah",
      });
    }

    const token = jwt.sign(
      {
        email,
        role: "admin",
      },
      "SECRET_KEY_DEV",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login success",
      token,
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({
      message: "Server error",
    });
  }
};
