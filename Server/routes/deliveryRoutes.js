import express from "express";
import authenticateToken from "../middlewares/auth.js";

const router = express.Router();

// Placeholder routes for delivery
router.get("/", authenticateToken, (req, res) => {
  res.json({ message: "Delivery endpoint", deliveries: [] });
});

router.post("/", authenticateToken, (req, res) => {
  res.json({ message: "Delivery created successfully" });
});

export default router;