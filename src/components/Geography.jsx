export default function Geography() {
  return (
    <section id="geo" className="section bg-white">
      <div className="container-custom">
        <div className="coverage-layout">
          <div>
            <h2 className="section-title">
              Из Могилёва. <span>По всей Беларуси.</span>
            </h2>
            <p className="coverage-description">
              Работаем в городе и области, перевозим автомобили между городами Беларуси. Возможен выезд в Россию: маршрут и стоимость обсудим по телефону.
            </p>

            <div className="route-help">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-route"><circle cx="6" cy="19" r="3"></circle><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"></path><circle cx="18" cy="5" r="3"></circle></svg>
              <div>
                <h3>Куда нужно перевезти автомобиль?</h3>
                <p>
                  Назовите место погрузки и пункт назначения. Для расчёта также понадобится модель, масса и состояние автомобиля.
                </p>
              </div>
            </div>
          </div>

          <div className="coverage-graphic">
            <div className="coverage-origin">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Могилёв</span>
              <small>Город и область</small>
            </div>

            <div className="coverage-line">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5V19M5 12L12 19L19 12"/>
              </svg>
              <span></span>
            </div>

            <div className="coverage-country">
              Беларусь
              <span>Перевозка по всей стране</span>
            </div>

            <div className="coverage-russia">
              <span>Выезд в Россию</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-route" aria-hidden="true"><circle cx="6" cy="19" r="3"></circle><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"></path><circle cx="18" cy="5" r="3"></circle></svg>
              <small>По согласованному маршруту</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}