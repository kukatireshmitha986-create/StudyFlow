
import { useState } from "react";
import { X, Save } from "lucide-react";
import api from "../services/api";

const EditSessionForm = ({ session, onClose, onSessionUpdated }) => {
  const [formData, setFormData] = useState({
    subject: session.subject || "",
    topic: session.topic || "",
    studyDate: session.studyDate
      ? new Date(session.studyDate).toISOString().split("T")[0]
      : "",
    duration: session.duration || 60,
    reminderTime: session.reminderTime || "18:00",
    status: session.status || "Pending",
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

      await api.put(`/sessions/${session._id}`, {
        ...formData,
        duration: Number(formData.duration),
      });

      await onSessionUpdated();
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update study session. Please try again."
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
        aria-labelledby="edit-session-title"
      >
        <div className="modal-header">
          <div>
            <span className="auth-eyebrow">UPDATE YOUR PLAN</span>
            <h2 id="edit-session-title">Edit Study Session</h2>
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
            <label htmlFor="edit-subject">Subject</label>
            <input
              className="session-input"
              id="edit-subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              minLength={2}
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="edit-topic">Topic</label>
            <input
              className="session-input"
              id="edit-topic"
              name="topic"
              type="text"
              value={formData.topic}
              onChange={handleChange}
              minLength={2}
              maxLength={200}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="edit-date">Study date</label>
              <input
                className="session-input"
                id="edit-date"
                name="studyDate"
                type="date"
                value={formData.studyDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-duration">Duration (minutes)</label>
              <input
                className="session-input"
                id="edit-duration"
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

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="edit-reminder">Reminder time</label>
              <input
                className="session-input"
                id="edit-reminder"
                name="reminderTime"
                type="time"
                value={formData.reminderTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-status">Status</label>
              <select
                className="session-input"
                id="edit-status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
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
              <Save size={17} />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSessionForm;
