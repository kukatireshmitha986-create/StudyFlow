
const mongoose = require("mongoose");

const studySessionSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      minlength: [2, "Subject must contain at least 2 characters"],
      maxlength: [100, "Subject cannot exceed 100 characters"]
    },

    topic: {
      type: String,
      required: [true, "Topic is required"],
      trim: true,
      minlength: [2, "Topic must contain at least 2 characters"],
      maxlength: [200, "Topic cannot exceed 200 characters"]
    },

    studyDate: {
      type: Date,
      required: [true, "Study date is required"]
    },

    duration: {
      type: Number,
      required: [true, "Duration is required"],
      min: [1, "Duration must be greater than 0"],
      validate: {
        validator: Number.isInteger,
        message: "Duration must be a whole number of minutes"
      }
    },

    reminderTime: {
      type: String,
      required: [true, "Reminder time is required"],
      match: [
        /^([01]\d|2[0-3]):([0-5]\d)$/,
        "Reminder time must be in HH:mm format"
      ]
    },

    status: {
      type: String,
      enum: {
        values: ["Pending", "Completed"],
        message: "Status must be Pending or Completed"
      },
      default: "Pending"
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
      index: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("StudySession", studySessionSchema);
