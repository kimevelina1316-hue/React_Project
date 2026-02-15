import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import FilmPage from './pages/FilmPage';
import TicketsPage from './pages/TicketsPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="container">
            <Header variant="main" />
            <main className="afisha">
              <h1 className="mb-4">Афиша</h1>
              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                <div className="col">
                  <div className="film-card">
                    <img src="/images/venom.jpg" alt="Веном 2" />
                    <div className="film-info">
                      <h3 className="film-title">Веном 2 (16+)</h3>
                      <p className="film-genre">Боевик</p>
                      <p className="film-year">США, 2023</p>
                      <div className="rating">
                        <span>★★★★☆</span>
                        <span>Кинорейтинг: 8.4</span>
                      </div>
                      <Link to="/film/1" className="btn btn-purple w-100">
                        Подробнее
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className="film-card">
                    <img src="/images/soika.jpg" alt="Голодные игры" />
                    <div className="film-info">
                      <h3 className="film-title">Голодные игры (12+)</h3>
                      <p className="film-genre">Антиутопия</p>
                      <p className="film-year">США, 2023</p>
                      <div className="rating">
                        <span>★★★★☆</span>
                        <span>Кинорейтинг: 8.4</span>
                      </div>
                      <Link to="/film/2" className="btn btn-purple w-100">
                        Подробнее
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className="film-card">
                    <img src="/images/spider.jpg" alt="Человек-паук" />
                    <div className="film-info">
                      <h3 className="film-title">Человек-паук</h3>
                      <p className="film-genre">Фантастика, приключения</p>
                      <p className="film-year">США, 2023</p>
                      <div className="rating">
                        <span>★★★★☆</span>
                        <span>Кинорейтинг: 8.4</span>
                      </div>
                      <Link to="/film/3" className="btn btn-purple w-100">
                        Подробнее
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        } />
        
        <Route path="/film/:id" element={<FilmPage/>} />
        <Route path="/tickets" element={<TicketsPage/>} />
      </Routes>
    </Router>
  );
}