const jwt = require("jsonwebtoken");

exports.login = async (email, password) => {
  try {
    // ADMIN HARDCODE (UNTUK DEV)
    if (email === "admin@email.com" && password === "passwordadmin") {
      const token = jwt.sign(
        {
          email: "admin@email.com",
          role: "admin",
        },
        "SECRET_KEY_DEV", // ⬅️ JANGAN PAKAI ENV DULU
        {
          expiresIn: "1d",
        }
      );

      return token;
    }

    return null;
  } catch (err) {
    console.error("AUTH SERVICE ERROR:", err);
    throw err;
  }
};
