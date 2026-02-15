import React from 'react';
import { Link } from 'react-router-dom';

function Header({ variant = "main" }) {
  // variant: "main" — для главной и фильма, "tickets" — для страницы билетов

  const renderNavLeft = () => {
    if (variant === "tickets") {
      return (
        <div className="d-flex gap-2">
          <Link to="/profile" className="nav-link-custom">
            <img src="/images/Profile.svg" alt="Профиль" width="20" height="20" />
            <span>Профиль</span>
            </Link>
        </div>
      );
    }

    return (
      <div className="d-flex gap-2">
        <Link to="/profile" className="nav-link-custom">
          <img src="/images/Profile.svg" alt="Профиль" />
          <span>Профиль</span>
        </Link>
        <Link to="/tickets" className="nav-link-custom">
          <img src="/images/Tickets.svg" alt="Билеты" />
          <span>Билеты</span>
        </Link>
      </div>
    );
  };

  const renderNavRight = () => {
    if (variant === "tickets") {
      return (
        <div className="d-flex gap-2">
          <Link to="/" className="go-home-link">
            <img src="/images/Exit.svg" alt="Выход" width="20" height="20" />
            <span>На главную</span>
          </Link>
          <a href="#" className="nav-link-custom">
            <img src="/images/Vector.svg" alt="Солнце" width="20" height="20" />
          </a>
        </div>
      );
    }

    return (
      <div className="d-flex gap-2">
        <Link to="/" className="nav-link-custom">
          <img src="/images/Exit.svg" alt="Выход" />
          <span>Выход</span>
        </Link>
        <a href="#" className="nav-link-custom">
          <img src="/images/Vector.svg" alt="Солнце" />
        </a>
      </div>
    );
  };

  return (
    <header className={`header-section ${variant === "tickets" ? "pb-4 border-bottom border-secondary" : ""}`}>
      <div className="d-flex justify-content-between align-items-center">
       
        <div className="logo">
          <img src="/images/Logo_Cinema.svg" alt="Кинотеатр" />
        </div>

   
        {renderNavLeft()}

       
        {renderNavRight()}
      </div>
    </header>
  );
}

export default Header;