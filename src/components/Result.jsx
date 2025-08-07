import React, { useState } from "react";

export default function Result({ score, answers, questions, onRetake, onDashboard }) {
  const [reviewMode, setReviewMode] = useState(false);

  return (
    <div className="result-container card">
      <h2>Your Score: {score} / {questions.length}</h2>
      <button className="button" onClick={() => setReviewMode(!reviewMode)}>
        {reviewMode ? "Hide Review" : "Review Answers"}
      </button>

      {reviewMode && (
        <ul className="review-list">
          {questions.map((q, idx) => {
            const userAnswer = answers[q.id];
            return (
              <li key={q.id} className="review-item">
                <b>Q{idx + 1}. {q.text}</b>
                <ul>
                  {q.options.map((opt, i) => {
                    let style = {};
                    if (i === q.answer) style = { color: "green", fontWeight: "bold" };
                    if (i === userAnswer && i !== q.answer) style = { color: "red" };
                    return (
                      <li key={i} style={style}>
                        {opt}
                        {i === q.answer && " ✔️"}
                        {i === userAnswer && i !== q.answer && " ✖️"}
                      </li>
                    );
                  })}
                </ul>
                <div>
                  <small>
                    Your answer:{" "}
                    <b>
                      {typeof userAnswer === "number"
                        ? q.options[userAnswer]
                        : "No answer"}
                    </b>
                  </small>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="result-buttons">
        <button className="button" onClick={onRetake}>
          Retake Exam
        </button>
        <button className="button secondary" onClick={onDashboard}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
