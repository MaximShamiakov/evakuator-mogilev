import { CONTACTS, PRICES } from '../data';

export default function Faq() {
  const faqs = [
    {
      q: "Можно вызвать эвакуатор ночью?",
      a: "Да, мы работаем круглосуточно, без выходных. Подача возможна в любое время суток — вызвать эвакуатор в Могилёве можно ночью и в праздники.",
    },
    {
      q: "Как быстро приедет эвакуатор?",
      a: "Ориентировочное время подачи — от 20 минут. Точное время зависит от адреса и дорожной обстановки, уточняем при звонке. Работаем быстро и без задержек.",
    },
    {
      q: "Вы перевозите автомобили после ДТП?",
      a: "Да, перевозим повреждённые автомобили. Опишите состояние машины при звонке, чтобы мы согласовали погрузку. Помощь после ДТП — круглосуточно.",
    },
    {
      q: "Что делать, если заблокированы колёса?",
      a: "Сообщите об этом при звонке. Мы уточним возможность и условия погрузки в вашей ситуации. Эвакуатор приедет и поможет.",
    },
    {
      q: "Можно перевезти машину в другой город?",
      a: "Да, выполняем междугородние перевозки по Беларуси. Для поездки в Россию маршрут и стоимость согласуем отдельно. Эвакуатор работает по всей стране.",
    },
    {
      q: "Как рассчитывается стоимость?",
      a: `Базовая стоимость погрузки в Могилёве — ${PRICES.loadingMogilev} ${PRICES.currency}. За городом — ${PRICES.outOfTownBase} ${PRICES.currency} + ${PRICES.outOfTownPerKm} ${PRICES.currencyPerKm} за километр. Итоговую сумму уточняем при звонке. Недорого и без скрытых доплат.`,
    },
  ];

  return (
    <section id="faq" className="section bg-white">
      <div className="container-custom">
        <div className="faq-layout">
          <div>
            <h2 className="section-title">
              Что стоит знать <span>перед вызовом</span>
            </h2>
            <p>Если ваша ситуация отличается, позвоните. Обсудим её отдельно.</p>
            <a href={CONTACTS.phoneMainLink} className="text-link">
              {CONTACTS.phoneMain}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
            </a>
          </div>

          <div>
            {faqs.map((item, index) => (
              <details key={index} className="faq-item">
                <summary>
                  {item.q}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}