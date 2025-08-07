// src/components/Sidebar.js
import React from "react";

export default function Sidebar({
  currentPage,
  setCurrentPage,
  startExam,
  user,
  setSelectedCategory,
}) {
  return (
    <aside className="sidebar">
      {/* Logo and portal name */}
      <div className="sidebar-logo">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3640/3640209.png"
          alt="Portal Logo"
          loading="lazy"
        />
        <span>UrExamPortal</span>
      </div>

      {/* Navigation menu */}
      <nav className="sidebar-nav">
        <button
          className={currentPage === "dashboard" ? "active" : ""}
          onClick={() => setCurrentPage("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={currentPage === "exam" ? "active" : ""}
          onClick={startExam}
        >
          Take Exam
        </button>

        <button
          className={currentPage === "result" ? "active" : ""}
          onClick={() => setCurrentPage("result")}
        >
          Results
        </button>

        {/* Option to change exam section / category */}
        <button
          onClick={() => {
            setSelectedCategory(null);
            setCurrentPage("dashboard");
          }}
          style={{ marginTop: "1rem" }}
        >
          Change Section
        </button>
      </nav>

      {/* Footer info */}
      <footer className="sidebar-footer">&copy; 2025 UrExamPortal</footer>
    </aside>
  );
}
