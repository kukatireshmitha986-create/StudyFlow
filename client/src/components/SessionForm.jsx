
import { useState } from "react";
import { X, PlusCircle } from "lucide-react";
import api from "../services/api";

const SessionForm = ({ onClose, onSessionCreated }) => {
  const [formData, setFormData] = useState({
    subject: "",
    topic: "",
    studyDate: new Date().toISOString().split("T")[0],
    duration: 60,
    reminderTime: "18:00",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (Number(formData.duration) < 1) {
      setError("Duration must be at least 1 minute.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/sessions", {
        ...formData,
        duration: Number(formData.duration),
      });

      await onSessionCreated();
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create study session. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div
        className="session-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="session-form-title"
      >
        <div className="modal-header">
          <div>
            <span className="auth-eyebrow">PLAN YOUR LEARNING</span>
            <h2 id="session-form-title">Add Study Session</h2>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={21} />
          </button>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              className="session-input"
              id="subject"
              name="subject"
              type="text"
              placeholder="e.g. Mathematics"
              value={formData.subject}
              onChange={handleChange}
              minLength={2}
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="topic">Topic</label>
            <input
              className="session-input"
              id="topic"
              name="topic"
              type="text"
              placeholder="e.g. Differential Equations"
              value={formData.topic}
              onChange={handleChange}
              minLength={2}
              maxLength={200}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="studyDate">Study date</label>
              <input
                className="session-input"
                id="studyDate"
                name="studyDate"
                type="date"
                value={formData.studyDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="duration">Duration (minutes)</label>
              <input
                className="session-input"
                id="duration"
                name="duration"
                type="number"
                min="1"
                step="1"
                value={formData.duration}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="reminderTime">Reminder time</label>
            <input
              className="session-input"
              id="reminderTime"
              name="reminderTime"
              type="time"
              value={formData.reminderTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="auth-submit modal-submit"
              disabled={loading}
            >
              <PlusCircle size={17} />
              {loading ? "Creating..." : "Create Session"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SessionForm;
