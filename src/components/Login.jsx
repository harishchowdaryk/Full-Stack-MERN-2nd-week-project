import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    onLogin({ name: name.trim() });
  };
  return (
    <div className="login-background">
      <form className="login-card" onSubmit={handleSubmit}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3640/3640209.png"
          alt="Exam Logo"
        />
        <h2>Welcome to UrExamPortal</h2>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
        />
        {error && <div className="error-msg">{error}</div>}
        <button type="submit" className="button" style={{ marginTop: 16 }}>
          Log In
        </button>
      </form>
    </div>
  );
}
