import React from "react";
import questionBank from "../questions";

// Map across categories for user to pick
export default function CategorySelect({ onSelect, user }) {
  return (
    <div className="category-select-bg">
      <div className="category-select-card">
        <h2>Hi {user.name}, choose your exam section</h2>
        <div className="category-options">
          {Object.entries(questionBank).map(([key, arr]) => (
            <button key={key}
              className="category-btn"
              onClick={() => onSelect(key)}
            >
              <img src={arr.image} alt={arr.displayName} style={{ width: 56, marginBottom: 12 }}/>
              <span>{arr.displayName}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
