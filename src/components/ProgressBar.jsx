import React from "react";

export default function ProgressBar({ current, total }) {
  const percent = ((current + 1) / total) * 100;
  return (
    <div className="progress-bar-wrapper">
      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="progress-text">
        Question {current + 1} of {total}
      </div>
    </div>
  );
}
