import React from 'react';
import Header from '../components/Header';
import '../styles/tickets.css'; 

function TicketsPage() {
  return (
    <div className="container py-4">
      <Header variant="tickets" />
      
      <main>
        <div className="lead mb-4">
          <h1>Возврат билетов</h1>
        </div>

        <div className="info-block">
          <h2 className="mb-3">Возврат электронного билета возможен в следующих случаях</h2>

          <div className="info-columns d-flex gap-3 mb-3">
            <div className="info-column flex-fill">
              <div className="info-item d-flex gap-2 align-items-start">
                <img 
                  src="https://goodwincinema.ru/_next/image/?url=%2FClock.png&w=96&q=75" 
                  width="32" 
                  height="32" 
                  alt="Часы"
                />
                <p className="m-0">
                  До начала сеанса, право посещения которого дает сдаваемый электронный билет, 
                  осталось не менее 30 минут.
                </p>
              </div>
            </div>

            <div className="info-column flex-fill">
              <div className="info-item d-flex gap-2 align-items-start">
                <img 
                  src="https://goodwincinema.ru/_next/image/?url=%2FTickets.png&w=96&q=75" 
                  width="32" 
                  height="32" 
                  alt="Билеты"
                />
                <p className="m-0">
                  Обмен электронного билета на Билет не был произведен. 
                  Иными словами, билет не был распечатан в кассе.
                </p>
              </div>
            </div>
          </div>

          <div className="info-notes pt-2 mt-2 border-top">
            <p>
              <span className="text-danger fw-bold">*</span> Сдать электронные билеты на сеанс, 
              до начала которого осталось менее 30 минут, можно только в кассе Кинотеатра 
              на основании письменного заявления Пользователя при условии что сеанс еще не начался.
            </p>
            <p>
              Сдать электронные билеты, обмененные на Билеты (т.е. распечатанные в кассе) 
              можно в кассе Кинотеатра на основании письменного заявления Пользователя 
              при условии, что до начала сеанса осталось не менее 60 минут.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default TicketsPage;