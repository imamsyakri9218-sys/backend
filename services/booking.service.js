const db = require("../config/db");

exports.create = async (data) => {
  const { userId, nama, nim, fakultas, tanggal, jam } = data;

  const [result] = await db.query(
    `INSERT INTO bookings 
     (user_id, nama, nim, fakultas, tanggal, jam)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [userId, nama, nim, fakultas, tanggal, jam]
  );

  return { id: result.insertId, ...data };
};

exports.getAll = async () => {
  const [rows] = await db.query("SELECT * FROM bookings");
  return rows;
};
