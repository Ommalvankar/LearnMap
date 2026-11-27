import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const subjects = [
    {
      name: "English",
      key: "english",
      icon: "📖",
    },
    {
      name: "Mathematics",
      key: "mathematics",
      icon: "📐",
    },
    {
      name: "Science",
      key: "science",
      icon: "🔬",
    },
    {
      name: "Geography",
      key: "geography",
      icon: "🌍",
    },
    {
      name: "History",
      key: "history",
      icon: "🏛️",
    },
    {
      name: "Computer Science",
      key: "computer-science",
      icon: "💻",
    },
  ];

  const TOTAL_CHAPTERS = 16;

  const [quizResults, setQuizResults] = useState([]);

  // Load completed quiz results
  const loadQuizResults = () => {
    try {
      const savedResults = JSON.parse(
        localStorage.getItem("quizResults") || "[]"
      );

      if (Array.isArray(savedResults)) {
        setQuizResults(savedResults);
      } else {
        setQuizResults([]);
      }
    } catch (error) {
      console.log("Error loading quiz results:", error);
      setQuizResults([]);
    }
  };

  useEffect(() => {
    loadQuizResults();

    // Update dashboard when quiz is completed
    window.addEventListener(
      "quizResultsUpdated",
      loadQuizResults
    );

    // Update when localStorage changes
    window.addEventListener(
      "storage",
      loadQuizResults
    );

    // Reload when window gets focus
    window.addEventListener(
      "focus",
      loadQuizResults
    );

    return () => {
      window.removeEventListener(
        "quizResultsUpdated",
        loadQuizResults
      );

      window.removeEventListener(
        "storage",
        loadQuizResults
      );

      window.removeEventListener(
        "focus",
        loadQuizResults
      );
    };
  }, []);

  // Count completed chapters for a subject
  const getCompletedCount = (subjectKey) => {
    return quizResults.filter(
      (result) =>
        result.subjectKey === subjectKey
    ).length;
  };

  // Calculate progress percentage
  const getProgress = (subjectKey) => {
    const completed =
      getCompletedCount(subjectKey);

    return Math.min(
      Math.round(
        (completed / TOTAL_CHAPTERS) * 100
      ),
      100
    );
  };

  // Total completed chapters
  const completedChapters =
    quizResults.length;

  // Latest 3 quizzes
  const recentQuizzes = [
    ...quizResults,
  ]
    .reverse()
    .slice(0, 3);

  const studentName =
    JSON.parse(
      localStorage.getItem("studentAccount") || "{}"
    ).name || "Student";

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <header className="dashboard-header">

        <div
          className="dashboard-logo"
          onClick={() => navigate("/")}
        >
          LEARN MAP
        </div>

        <div className="dashboard-header-right">
          <button
            className="home-btn"
            onClick={() => navigate("/")}
          >
            Home
          </button>

          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>

      </header>

      {/* MAIN CONTENT */}
      <main className="dashboard-content">

        {/* WELCOME */}
        <section className="welcome-section">

          <p className="welcome-small">
            WELCOME BACK
          </p>

          <h1>
            Good Morning, {studentName} 👋
          </h1>

          <p>
            Ready to continue your learning journey?
          </p>

        </section>

        {/* STAT CARDS */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon">
              📚
            </div>

            <div>
              <h2>{subjects.length}</h2>
              <p>Subjects</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              📝
            </div>

            <div>
              <h2>
                {subjects.length *
                  TOTAL_CHAPTERS}
              </h2>
              <p>Available Quizzes</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              🏆
            </div>

            <div>
              <h2>{completedChapters}</h2>
              <p>Completed</p>
            </div>
          </div>

        </section>

        {/* LEARNING PROGRESS */}
        <section className="learning-section">

          <div className="section-heading">
            <div>
              <p className="section-label">
                YOUR LEARNING
              </p>

              <h2>
                Subject Progress
              </h2>
            </div>
          </div>

          <div className="subjects-progress">

            {subjects.map((subject) => {
              const completed =
                getCompletedCount(
                  subject.key
                );

              const progress =
                getProgress(
                  subject.key
                );

              return (
                <div
                  className="subject-progress-card"
                  key={subject.key}
                >

                  <div className="subject-top">

                    <div className="subject-info">

                      <div className="subject-icon">
                        {subject.icon}
                      </div>

                      <div>
                        <h3>
                          {subject.name}
                        </h3>

                        <p>
                          {completed} /{" "}
                          {TOTAL_CHAPTERS} chapters
                          completed
                        </p>
                      </div>

                    </div>

                    <span className="progress-percent">
                      {progress}%
                    </span>

                  </div>

                  <div className="progress-track">

                    <div
                      className="progress-fill"
                      style={{
                        width: `${progress}%`,
                      }}
                    ></div>

                  </div>

                  <button
                    className="continue-btn"
                    onClick={() =>
                      navigate(
                        `/chapters/${subject.key}`
                      )
                    }
                  >
                    {completed === 0
                      ? "Start Learning"
                      : completed ===
                        TOTAL_CHAPTERS
                      ? "Review Chapters"
                      : "Continue Learning"}
                  </button>

                </div>
              );
            })}

          </div>

        </section>

        {/* RECENT QUIZZES */}
        <section className="recent-section">

          <div className="section-heading">

            <div>
              <p className="section-label">
                YOUR ACTIVITY
              </p>

              <h2>
                Recent Quizzes
              </h2>
            </div>

          </div>

          {recentQuizzes.length === 0 ? (

            <div className="empty-quizzes">

              <div className="empty-icon">
                📝
              </div>

              <h3>
                No quizzes completed yet
              </h3>

              <p>
                Complete your first chapter quiz
                and your result will appear here.
              </p>

              <button
                onClick={() =>
                  navigate("/chapters/english")
                }
              >
                Start a Quiz
              </button>

            </div>

          ) : (

            <div className="recent-quizzes-list">

              {recentQuizzes.map(
                (quiz, index) => (

                  <div
                    className="recent-quiz-card"
                    key={`${quiz.subjectKey}-${quiz.chapterKey}-${index}`}
                  >

                    <div className="recent-quiz-icon">
                      {subjects.find(
                        (subject) =>
                          subject.key ===
                          quiz.subjectKey
                      )?.icon || "📝"}
                    </div>

                    <div className="recent-quiz-info">

                      <h3>
                        {quiz.chapter}
                      </h3>

                      <p>
                        {quiz.subject}
                      </p>

                    </div>

                    <div className="recent-quiz-score">

                      <strong>
                        {quiz.percentage}%
                      </strong>

                      <span>
                        {quiz.score} / {quiz.total}
                      </span>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </section>

      </main>

      {/* BOTTOM NAVIGATION */}
      <nav className="dashboard-bottom-nav">

        <button
          onClick={() => navigate("/")}
        >
          <span>⌂</span>
          <small>Home</small>
        </button>

        <button
          onClick={() =>
            navigate("/chapters/english")
          }
        >
          <span>📚</span>
          <small>Subjects</small>
        </button>

        <button
          onClick={() => navigate("/about")}
        >
          <span>ⓘ</span>
          <small>About</small>
        </button>

        <button className="active">
          <span>👤</span>
          <small>Dashboard</small>
        </button>

      </nav>

    </div>
  );
}

export default Dashboard;