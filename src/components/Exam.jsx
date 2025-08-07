// src/components/Exam.js
import React, { useState, useEffect } from "react";
import Question from "./Question";
import Timer from "./Timer";
import ProgressBar from "./ProgressBar";

export default function Exam({ questions, onFinish }) {
  const [userAnswers, setUserAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // Animate fade on question change
  useEffect(() => {
    setFade(false);
    const fadeTimeout = setTimeout(() => setFade(true), 50);
    return () => clearTimeout(fadeTimeout);
  }, [currentIndex]);

  // Handle answer selection
  const handleAnswer = (questionId, selectedOptionIndex) => {
    setUserAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: selectedOptionIndex,
    }));
  };

  // Go to next question if not last
  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  // Go to previous question if not first
  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  // Calculate score and finish exam
  const finishExam = () => {
    const score = questions.reduce(
      (acc, q) => acc + (userAnswers[q.id] === q.answer ? 1 : 0),
      0
    );
    onFinish(userAnswers, score);
  };

  return (
    <div className="exam-container card">
      <ProgressBar current={currentIndex} total={questions.length} />
      <Timer duration={60} onTimeUp={finishExam} />

      <div className={`question-fade${fade ? " active" : ""}`}>
        <Question
          question={questions[currentIndex]}
          selected={userAnswers[questions[currentIndex].id]}
          onSelect={handleAnswer}
        />
      </div>

      <div className="exam-footer">
        <button
          className="button secondary"
          onClick={prevQuestion}
          disabled={currentIndex === 0}
        >
          Previous
        </button>
        <button
          className="button"
          onClick={currentIndex === questions.length - 1 ? finishExam : nextQuestion}
        >
          {currentIndex === questions.length - 1 ? "Submit" : "Next"}
        </button>
      </div>
    </div>
  );
}
