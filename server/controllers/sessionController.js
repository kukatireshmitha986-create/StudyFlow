
const StudySession = require("../models/StudySession");

// @desc    Create a new study session
// @route   POST /api/sessions
// @access  Private
const createSession = async (req, res) => {
  try {
    const {
      subject,
      topic,
      studyDate,
      duration,
      reminderTime,
      status,
    } = req.body;

    if (
      !subject ||
      !topic ||
      !studyDate ||
      duration === undefined ||
      duration === null ||
      !reminderTime
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required session details.",
      });
    }

    const session = await StudySession.create({
      subject,
      topic,
      studyDate,
      duration,
      reminderTime,
      status,
      user: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Study session created successfully.",
      session,
    });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Create session error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create study session.",
    });
  }
};

// @desc    Get all study sessions for logged-in user
// @route   GET /api/sessions
// @access  Private
const getSessions = async (req, res) => {
  try {
    const sessions = await StudySession.find({
      user: req.user._id,
    }).sort({ studyDate: -1, createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: sessions.length,
      sessions,
    });
  } catch (error) {
    console.error("Get sessions error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch study sessions.",
    });
  }
};

// @desc    Get a single study session
// @route   GET /api/sessions/:id
// @access  Private
const getSessionById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "Invalid study session ID.",
      });
    }

    const session = await StudySession.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found.",
      });
    }

    return res.status(200).json({
      success: true,
      session,
    });
  } catch (error) {
    console.error("Get session error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch study session.",
    });
  }
};

// @desc    Update a study session
// @route   PUT /api/sessions/:id
// @access  Private
const updateSession = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "Invalid study session ID.",
      });
    }

    const allowedFields = [
      "subject",
      "topic",
      "studyDate",
      "duration",
      "reminderTime",
      "status",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update.",
      });
    }

    const session = await StudySession.findOneAndUpdate(
      {
        _id: id,
        user: req.user._id,
      },
      updates,
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Study session updated successfully.",
      session,
    });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Update session error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update study session.",
    });
  }
};

// @desc    Delete a study session
// @route   DELETE /api/sessions/:id
// @access  Private
const deleteSession = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "Invalid study session ID.",
      });
    }

    const session = await StudySession.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Study session deleted successfully.",
    });
  } catch (error) {
    console.error("Delete session error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete study session.",
    });
  }
};

module.exports = {
  createSession,
  getSessions,
  getSessionById,
  updateSession,
  deleteSession,
};
