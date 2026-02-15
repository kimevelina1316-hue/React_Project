import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';

// Временные данные (позже вынесем в отдельный файл)
const filmData = {
  1: {
    title: "Веном 2 (16+)",
    image: "/images/venom.jpg",
    genre: "Боевик",
    country: "США, 2023",
    rating: "★★★★☆",
    ratingValue: "8.4",
    description: "Что ожидает главного героя и его тайного друга, в новой части фильма, где всё тайное станет явным...",
    sessions: {
      "Красный зал": ["11:40", "12:40", "13:40", "14:40", "16:40"],
      "Синий зал": ["11:15", "12:15", "13:15"],
      "Вип-зал": ["11:40", "11:42", "11:45", "11:47"]
    }
  },
  // Можно добавить другие фильмы по аналогии
  2: {
    title: "Голодные игры (12+)",
    image: "/images/soika.jpg",
    genre: "Антиутопия",
    country: "США, 2023",
    rating: "★★★★☆",
    ratingValue: "8.4",
    description: "Описание фильма...",
    sessions: {
      "Красный зал": ["10:00", "13:00", "16:00"],
      "Синий зал": ["11:00", "14:00"]
    }
  },
  3: {
    title: "Человек-паук",
    image: "/images/spider.jpg",
    genre: "Фантастика, приключения",
    country: "США, 2023",
    rating: "★★★★☆",
    ratingValue: "8.4",
    description: "Описание фильма...",
    sessions: {
      "Красный зал": ["12:00", "15:00", "18:00"],
      "Вип-зал": ["14:00", "17:00"]
    }
  }
};

function FilmPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const film = filmData[id];
  
  if (!film) {
    return <div>Фильм не найден</div>;
  }
  
  const handleBack = () => {
    navigate(-1); // назад в истории
  };
  
  const handleContinue = () => {
    alert('Оформление заказа. Данные отправлены.');
  };
  
  return (
    <div className="container">
      <Header variant="main" />
      
      <div className="back-btn" onClick={handleBack}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 19l-7-7 7-7"></path>
        </svg>
        Назад
      </div>
      
      <div className="film-header">
        <div className="poster">
          <img src={film.image} alt={film.title} />
        </div>
        <div className="film-details">
          <h1>{film.title}</h1>
          <div className="genre-year">
            {film.genre} • {film.country}
          </div>
          <div className="d-flex align-items-center gap-2 mb-3">
            <span style={{ color: "#F2EC32" }}>{film.rating}</span>
            <span className="text-muted">Кинорейтинг: {film.ratingValue}</span>
          </div>
          <p className="description">
            {film.description}
          </p>
        </div>
      </div>
      
      <div className="schedule">
        <h2>Расписание</h2>
        
        {Object.entries(film.sessions).map(([hall, times]) => (
          <div className="session-group" key={hall}>
            <h3>{hall}</h3>
            <div className="sessions">
              {times.map((time, index) => (
                <span className="session-badge" key={index}>
                  {time}
                </span>
              ))}
            </div>
          </div>
        ))}
        
        <button className="btn btn-purple w-100 mt-4" onClick={handleContinue}>
          Продолжить
        </button>
      </div>
    </div>
  );
}

export default FilmPage;