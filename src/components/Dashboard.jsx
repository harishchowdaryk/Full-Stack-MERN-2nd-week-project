import React from "react";

export default function Dashboard({ startExam }) {
  return (
    <div className="dashboard card">
      <h3>Welcome to your dashboard!</h3>
      <p>Click below to start your exam session.</p>
      <button className="button start-btn" onClick={startExam}>
        Start Exam
      </button>
      <div className="dashboard-info">
        <div className="info-box">
          <h4>Upcoming Exam</h4>
          <p>React Basics - Next Monday 10:00 AM</p>
        </div>
        <div className="info-box">
          <h4>Quick Stats</h4>
          <ul>
            <li>Tests Taken: 5</li>
            <li>Average Score: 78%</li>
            <li>Last Score: 85%</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
