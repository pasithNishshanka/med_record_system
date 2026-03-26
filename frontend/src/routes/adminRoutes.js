import express from "express";
import { createDoctor } from "../controllers/adminController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create-doctor", verifyToken, createDoctor);

export default router;