
const express = require("express");

const {
  createSession,
  getSessions,
  getSessionById,
  updateSession,
  deleteSession
} = require("../controllers/sessionController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// All session routes require authentication
router.use(protect);

// Create a study session
router.post("/", createSession);

// Get all study sessions
router.get("/", getSessions);

// Get a single study session
router.get("/:id", getSessionById);

// Update a study session
router.put("/:id", updateSession);

// Delete a study session
router.delete("/:id", deleteSession);

module.exports = router;
