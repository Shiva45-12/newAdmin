import express from "express";
import authenticateToken from "../middlewares/auth.js";

const router = express.Router();

// Placeholder routes for categories
router.get("/", authenticateToken, (req, res) => {
  res.json({ message: "Categories endpoint", categories: [] });
});

router.post("/", authenticateToken, (req, res) => {
  res.json({ message: "Category created successfully" });
});

export default router;