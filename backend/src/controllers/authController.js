import { pool } from "../config/db.js";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  const { email, registrationId } = req.body;

  // Admin Override
  if (email === "adminehr@gmail.com" && registrationId === "admin001") {
    const token = jwt.sign(
      { id: "admin", email, name: "Admin User", role: "admin" },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );
    return res.json({
      token,
      user: {
        id: "admin",
        name: "Admin User",
        email,
        registrationId,
        role: "admin"
      }
    });
  }

  const result = await pool.query(
    "SELECT * FROM doctors WHERE email=$1 AND registration_id=$2",
    [email, registrationId],
  );

  if (result.rows.length === 0) {
    return res.status(400).json({ message: "Invalid email or Registration ID" });
  }

  const doctor = result.rows[0];

  if (doctor.status !== "active") {
    return res.status(403).json({ message: "Doctor account inactive" });
  }

  const token = jwt.sign(
    { 
      id: doctor.id,
      email: doctor.email,
      name: doctor.name
    }, 
    "SECRET_KEY", 
    { expiresIn: "1d" }
  );

  res.json({ 
    token,
    user: {
      id: doctor.id,
      name: doctor.name,
      email: doctor.email,
      registrationId: doctor.registration_id
    }
  });
};
