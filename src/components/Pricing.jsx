import { PRICES, CONTACTS } from '../data';

export default function Pricing() {
  return (
    <section id="price" className="section bg-brand-gray">
      <div className="container-custom">
        <div className="section-heading">
          <h2 className="section-title">
            Стоимость <span>эвакуации</span>
          </h2>
          <p>
            Основные тарифы для эвакуации. Чтобы узнать итоговую сумму, расскажите о машине и маршруте.
          </p>
        </div>

        <div className="tariffs">
          <div className="tariff">
            <div className="tariff-heading">
              <h3 className="text-brand-black">Погрузка в Могилёве</h3>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div className="price-value">
              {PRICES.loadingMogilev} <span>{PRICES.currency}</span>
            </div>
            <p className="price-description">за погрузку автомобиля</p>
            <div className="tariff-bottom">
              <p>Это стоимость погрузки. Итоговую цену перевозки уточняйте по телефону.</p>
              <a href={CONTACTS.phoneMainLink} className="button button-outline">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Уточнить стоимость
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="tariff tariff-road">
            <div className="tariff-heading">
              <h3>За городом</h3>
              <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-orange">
                <circle cx="6" cy="19" r="3"/>
                <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/>
                <circle cx="18" cy="5" r="3"/>
              </svg>
            </div>
            <div className="road-price">
              <span>{PRICES.outOfTownBase} <small>{PRICES.currency}</small></span>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              <span>{PRICES.outOfTownPerKm} <small>{PRICES.currencyPerKm}</small></span>
            </div>
            <p className="price-description">погрузка + километраж</p>
            <div className="tariff-bottom">
              <p>Погрузка + стоимость километража. Расстояние для расчёта согласуем при звонке.</p>
              <a href={CONTACTS.phoneMainLink} className="button button-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Уточнить стоимость
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <p className="tariffs-note">
          Стоимость сложной погрузки, помощи на дороге и выезда в Россию уточняйте отдельно. Цену и время подачи согласуем перед выездом.
        </p>
      </div>
    </section>
  );
}