const db = require("../config/db");

/**
 * Ambil user berdasarkan email
 * Dipakai untuk LOGIN
 */
exports.getUserByEmail = async (email) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ? LIMIT 1",
    [email]
  );

  return rows[0]; // penting: return OBJECT, bukan array
};

/**
 * Ambil semua user (ADMIN)
 */
exports.getAllUsers = async () => {
  const [rows] = await db.query(
    "SELECT id, name, email, role, created_at FROM users"
  );
  return rows;
};

/**
 * Update role user (ADMIN)
 */
exports.updateUserRole = async (id, role) => {
  const [result] = await db.query(
    "UPDATE users SET role = ? WHERE id = ?",
    [role, id]
  );

  if (result.affectedRows === 0) return null;

  const [rows] = await db.query(
    "SELECT id, name, email, role FROM users WHERE id = ?",
    [id]
  );

  return rows[0];
};
