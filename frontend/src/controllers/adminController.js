import { pool } from "../config/db.js";

export const createDoctor = async (req, res) => {
  try {
    const { name, email, registrationId } = req.body;

    const result = await pool.query(
      `INSERT INTO doctors (name, email, registration_id)
       VALUES ($1, $2, $3) RETURNING *`,
      [name, email, registrationId]
    );

    res.json({ message: "Doctor created", doctor: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};