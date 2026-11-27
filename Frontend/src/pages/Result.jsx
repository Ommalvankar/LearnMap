import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Result.css";

function Result() {
  const navigate = useNavigate();

  const score = Number(localStorage.getItem("quizScore")) || 0;
  const total = Number(localStorage.getItem("totalQuestions")) || 0;

  const subject =
    localStorage.getItem("quizSubject") || "Quiz";

  const chapter =
    localStorage.getItem("quizChapter") || "Chapter";

  const subjectKey =
    localStorage.getItem("quizSubjectKey") || "";

  const chapterKey =
    localStorage.getItem("quizChapterKey") || "";

  const percentage =
    total > 0 ? Math.round((score / total) * 100) : 0;

  /* =========================
     SAVE RESULT
  ========================= */

  useEffect(() => {
    let oldResults = [];

    try {
      const savedResults = JSON.parse(
        localStorage.getItem("quizResults")
      );

      if (Array.isArray(savedResults)) {
        oldResults = savedResults;
      }
    } catch (error) {
      oldResults = [];
    }

    const newResult = {
      subject: subject,
      subjectKey: subjectKey,
      chapter: chapter,
      chapterKey: chapterKey,
      score: score,
      total: total,
      percentage: percentage,
      date: new Date().toLocaleDateString(),
    };

    /* Remove previous result of same chapter */

    const updatedResults = oldResults.filter(
      (result) =>
        !(
          result.subjectKey === subjectKey &&
          result.chapterKey === chapterKey
        )
    );

    /* Add latest result */

    updatedResults.push(newResult);

    localStorage.setItem(
      "quizResults",
      JSON.stringify(updatedResults)
    );
  }, [
    subject,
    subjectKey,
    chapter,
    chapterKey,
    score,
    total,
    percentage,
  ]);

  /* =========================
     RESULT MESSAGE
  ========================= */

  let resultTitle = "";
  let resultMessage = "";
  let resultIcon = "";

  if (percentage >= 90) {
    resultTitle = "Outstanding!";
    resultMessage =
      "Amazing work! You really mastered this quiz.";
    resultIcon = "🏆";
  } else if (percentage >= 75) {
    resultTitle = "Excellent Work!";
    resultMessage =
      "Great job! Your learning journey is going really well.";
    resultIcon = "🌟";
  } else if (percentage >= 50) {
    resultTitle = "Good Job!";
    resultMessage =
      "Nice effort! Keep practising and you will improve even more.";
    resultIcon = "👏";
  } else {
    resultTitle = "Keep Going!";
    resultMessage =
      "Every quiz is a chance to learn something new. Try again!";
    resultIcon = "💪";
  }

  const wrongAnswers = total - score;

  /* =========================
     TRY AGAIN
  ========================= */

  const tryAgain = () => {
    if (subjectKey && chapterKey) {
      navigate(`/quiz/${subjectKey}/${chapterKey}`);
    } else {
      navigate("/");
    }
  };

  /* =========================
     RENDER
  ========================= */

  return (
    <div className="result-page">

      <div className="result-shape shape-one"></div>
      <div className="result-shape shape-two"></div>
      <div className="result-shape shape-three"></div>

      <div className="result-container">

        <p className="result-label">
          QUIZ COMPLETED
        </p>

        <div className="result-icon">
          {resultIcon}
        </div>

        <h1 className="result-title">
          {resultTitle}
        </h1>

        <p className="result-message">
          {resultMessage}
        </p>

        <div className="result-info">
          <span>{subject}</span>

          <span className="result-dot">
            •
          </span>

          <span>{chapter}</span>
        </div>

        {/* SCORE CIRCLE */}

        <div
          className="score-circle"
          style={{ "--score": percentage }}
        >
          <div className="score-inner">

            <span className="score-number">
              {percentage}%
            </span>

            <span className="score-text">
              Score
            </span>

          </div>
        </div>

        {/* SCORE SUMMARY */}

        <div className="score-summary">

          <strong>
            {score} / {total}
          </strong>

          <span>
            Correct Answers
          </span>

        </div>

        {/* STATISTICS */}

        <div className="result-stats">

          <div className="stat-card">

            <div className="stat-icon correct-icon">
              ✓
            </div>

            <div>
              <strong>{score}</strong>
              <span>Correct</span>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon wrong-icon">
              ×
            </div>

            <div>
              <strong>{wrongAnswers}</strong>
              <span>Wrong</span>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon accuracy-icon">
              %
            </div>

            <div>
              <strong>{percentage}%</strong>
              <span>Accuracy</span>
            </div>

          </div>

        </div>

        {/* =========================
            BUTTONS
        ========================= */}

        <div className="result-buttons">

          {/* TRY AGAIN */}

          <button
            className="try-again-btn"
            onClick={tryAgain}
          >
            ↻ Try Again
          </button>

          {/* CHOOSE ANOTHER CHAPTER */}

          <button
            className="chapter-btn"
            onClick={() => {
              if (subjectKey) {
                navigate(`/chapters/${subjectKey}`);
              } else {
                navigate("/subjects");
              }
            }}
          >
            📚 Choose Another Chapter
          </button>

          {/* DASHBOARD */}

          <button
            className="dashboard-btn"
            onClick={() => navigate("/dashboard")}
          >
            📊 Dashboard
          </button>

          {/* HOME */}

          <button
            className="home-btn"
            onClick={() => navigate("/")}
          >
            🏠 Back to Home
          </button>

        </div>

      </div>

    </div>
  );
}

export default Result;