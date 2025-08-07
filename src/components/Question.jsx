import React from "react";

export default function Question({ question, selected, onSelect }) {
  return (
    <div className="question">
      <h3>{question.text}</h3>
      <ul className="options">
        {question.options.map((option, idx) => (
          <li key={idx}>
            <label className={`option-label ${selected === idx ? "selected" : ""}`}>
              <input
                type="radio"
                name={`q-${question.id}`}
                checked={selected === idx}
                onChange={() => onSelect(question.id, idx)}
              />
              {option}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
