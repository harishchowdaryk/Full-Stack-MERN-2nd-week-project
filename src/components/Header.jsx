import React from "react";

export default function Header({ currentPage }) {
  return (
    <header className="header-bar">
      <h2>{currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}</h2>
      <div className="user-info">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="User"
          loading="lazy"
          className="user-avatar"
        />
        <span>Guest User</span>
      </div>
    </header>
  );
}
