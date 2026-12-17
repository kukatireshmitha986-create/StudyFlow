
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  CalendarDays,
  Clock3,
  CheckCircle2,
  LogOut,
  RefreshCw,
  GraduationCap,
  Plus,
  Pencil,
  Trash2,
  Bell,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import SessionForm from "../components/SessionForm";
import EditSessionForm from "../components/EditSessionForm";

// Get today's date in local YYYY-MM-DD format.
const getToday = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Extract the date portion without timezone conversion.
const getSessionDate = (date) => {
  if (!date) return "";
  return String(date).slice(0, 10);
};

const getReminderStatus = (session) => {
  if (session.status === "Completed") {
    return "Completed";
  }

  const today = getToday();
  const sessionDate = getSessionDate(session.studyDate);

  if (sessionDate < today) {
    return "Overdue";
  }

  if (sessionDate > today) {
    return "Pending";
  }

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const [hours, minutes] = (session.reminderTime || "23:59")
    .split(":")
    .map(Number);

  const reminderMinutes = hours * 60 + minutes;

  if (currentMinutes >= reminderMinutes) {
    return "Due Now";
  }

  return "Pending";
};

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/sessions");
      setSessions(response.data.sessions || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load study sessions."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  // Today's sessions only.
  const todaySessions = sessions.filter(
    (session) => getSessionDate(session.studyDate) === getToday()
  );

  const todayCompleted = todaySessions.filter(
    (session) => session.status === "Completed"
  );

  const todayPending = todaySessions.filter(
    (session) => session.status === "Pending"
  );

  // Total completed study minutes for today.
  const todayCompletedMinutes = todayCompleted.reduce(
    (total, session) => total + Number(session.duration || 0),
    0
  );

  // Overall session counts.
  const completedSessions = sessions.filter(
    (session) => session.status === "Completed"
  );

  const pendingSessions = sessions.filter(
    (session) => session.status === "Pending"
  );

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const handleDelete = async (sessionId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this study session?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(sessionId);
      setError("");

      await api.delete(`/sessions/${sessionId}`);

      setSessions((previousSessions) =>
        previousSessions.filter((session) => session._id !== sessionId)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete study session."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const getStatusClass = (status) => {
    if (status === "Completed") return "completed";
    if (status === "Overdue") return "overdue";
    if (status === "Due Now") return "due-now";
    return "pending";
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <div className="brand-icon">
            <BookOpen size={23} />
          </div>
          <span>StudyFlow</span>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </header>

      <main className="dashboard-main">
        <section className="welcome-section">
          <div>
            <span className="dashboard-eyebrow">YOUR LEARNING SPACE</span>
            <h1>Welcome back, {user?.name || "Learner"}!</h1>
            <p>
              Stay consistent. Every study session brings you closer to
              your goals.
            </p>
          </div>

          <div className="welcome-icon">
            <GraduationCap size={42} />
          </div>
        </section>

        {/* Daily Progress Summary */}
        <section className="sessions-section">
          <div className="section-heading">
            <div>
              <h2>Today's Progress</h2>
              <p>Your learning progress for {formatDate(new Date())}.</p>
            </div>
          </div>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple">
                <BookOpen size={21} />
              </div>
              <div>
                <p>Today's Sessions</p>
                <h2>{todaySessions.length}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <p>Completed Today</p>
                <h2>{todayCompleted.length}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">
                <CalendarDays size={21} />
              </div>
              <div>
                <p>Pending Today</p>
                <h2>{todayPending.length}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon blue">
                <Clock3 size={21} />
              </div>
              <div>
                <p>Completed Study Time</p>
                <h2>
                  {Math.floor(todayCompletedMinutes / 60)}h{" "}
                  {todayCompletedMinutes % 60}m
                </h2>
              </div>
            </div>
          </section>
        </section>

        {/* Today's Study Sessions */}
        <section className="sessions-section">
          <div className="section-heading">
            <div>
              <h2>Today's Study Sessions</h2>
              <p>Check your study schedule and reminder status.</p>
            </div>
          </div>

          {loading ? (
            <div className="dashboard-empty">
              <div className="loader"></div>
              <p>Loading today's sessions...</p>
            </div>
          ) : todaySessions.length === 0 ? (
            <div className="dashboard-empty">
              <div className="empty-icon">
                <CalendarDays size={30} />
              </div>
              <h3>No sessions planned for today</h3>
              <p>Add a study session to start tracking today's progress.</p>
            </div>
          ) : (
            <div className="sessions-list">
              {todaySessions.map((session) => {
                const reminderStatus = getReminderStatus(session);

                return (
                  <article className="session-card" key={session._id}>
                    <div className="session-subject-icon">
                      <BookOpen size={20} />
                    </div>

                    <div className="session-details">
                      <h3>{session.subject}</h3>
                      <p>{session.topic}</p>

                      <div className="session-meta">
                        <span>
                          <Clock3 size={14} />
                          {session.duration} minutes
                        </span>

                        <span>
                          <Bell size={14} />
                          Reminder: {session.reminderTime}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`session-status ${getStatusClass(
                        reminderStatus
                      )}`}
                    >
                      {reminderStatus}
                    </span>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* All Study Sessions */}
        <section className="sessions-section">
          <div className="section-heading">
            <div>
              <h2>Your Study Sessions</h2>
              <p>
                All your planned learning activities. Total: {sessions.length}
              </p>
            </div>

            <div className="session-actions">
              <button
                className="refresh-button"
                onClick={fetchSessions}
                disabled={loading}
              >
                <RefreshCw size={17} />
                Refresh
              </button>

              <button
                className="add-session-button"
                onClick={() => setShowForm(true)}
              >
                <Plus size={18} />
                Add Session
              </button>
            </div>
          </div>

          {error && <div className="dashboard-error">{error}</div>}

          {loading ? (
            <div className="dashboard-empty">
              <div className="loader"></div>
              <p>Loading your sessions...</p>
            </div>
          ) : sessions.length === 0 ? (
            <div className="dashboard-empty">
              <div className="empty-icon">
                <BookOpen size={30} />
              </div>
              <h3>No study sessions yet</h3>
              <p>
                Start planning your learning journey by adding your first
                study session.
              </p>
            </div>
          ) : (
            <div className="sessions-list">
              {sessions.map((session) => {
                const reminderStatus = getReminderStatus(session);

                return (
                  <article className="session-card" key={session._id}>
                    <div className="session-subject-icon">
                      <BookOpen size={20} />
                    </div>

                    <div className="session-details">
                      <h3>{session.subject}</h3>
                      <p>{session.topic}</p>

                      <div className="session-meta">
                        <span>
                          <CalendarDays size={14} />
                          {formatDate(session.studyDate)}
                        </span>

                        <span>
                          <Clock3 size={14} />
                          {session.duration} minutes
                        </span>

                        <span>
                          <Bell size={14} />
                          {session.reminderTime}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`session-status ${getStatusClass(
                        reminderStatus
                      )}`}
                    >
                      {reminderStatus}
                    </span>

                    <div className="session-card-actions">
                      <button
                        className="edit-session-button"
                        onClick={() => setEditingSession(session)}
                        aria-label={`Edit ${session.subject}`}
                        title="Edit session"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className="delete-session-button"
                        onClick={() => handleDelete(session._id)}
                        disabled={deletingId === session._id}
                        aria-label={`Delete ${session.subject}`}
                        title="Delete session"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Overall Session Summary */}
        <section className="sessions-section">
          <div className="section-heading">
            <div>
              <h2>Overall Summary</h2>
              <p>Your progress across all study sessions.</p>
            </div>
          </div>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple">
                <BookOpen size={21} />
              </div>
              <div>
                <p>Total Sessions</p>
                <h2>{sessions.length}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <p>Completed</p>
                <h2>{completedSessions.length}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">
                <CalendarDays size={21} />
              </div>
              <div>
                <p>Pending</p>
                <h2>{pendingSessions.length}</h2>
              </div>
            </div>
          </section>
        </section>
      </main>

      <footer className="dashboard-footer">
        StudyFlow · Plan your sessions. Track your progress.
      </footer>

      {showForm && (
        <SessionForm
          onClose={() => setShowForm(false)}
          onSessionCreated={fetchSessions}
        />
      )}

      {editingSession && (
        <EditSessionForm
          session={editingSession}
          onClose={() => setEditingSession(null)}
          onSessionUpdated={fetchSessions}
        />
      )}
    </div>
  );
};

export default Dashboard;
