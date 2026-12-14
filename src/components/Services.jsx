export default function Services() {
  const services = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
          <circle cx="7" cy="17" r="2"/>
          <path d="M9 17h6"/>
          <circle cx="17" cy="17" r="2"/>
        </svg>
      ),
      title: "Эвакуация автомобиля",
      desc: "Легковые автомобили, внедорожники, микроавтобусы и мотоциклы массой до 3 тонн.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
          <path d="M12 8v4"/>
          <path d="M12 16h.01"/>
        </svg>
      ),
      title: "После ДТП",
      desc: "Перевезём повреждённый автомобиль. Опишите его состояние, чтобы согласовать погрузку.",
    },
    {
      icon: (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="10"/>
          <circle cx="12" cy="12" r="4"/>
        </svg>
      ),
      title: "Заблокированы колёса",
      desc: "Сообщите об этом при звонке. Уточним возможность и условия погрузки.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 5H19V11"/>
          <path d="M19 5L5 19"/>
        </svg>
      ),
      title: "Машина застряла",
      desc: "Поможем с застрявшим автомобилем с использованием лебёдки. Обсудим условия на месте вызова.",
    },
  ];

  return (
    <section id="services" className="section bg-white">
      <div className="container-custom">
        <div className="section-heading">
          <h2 className="section-title">
            Поможем, когда <span>машина не едет</span>
          </h2>
          <p>
            От поломки в городе до перевозки между городами. <strong>Вызвать эвакуатор в Могилёве</strong> можно круглосуточно — <strong>быстро, срочно, недорого</strong>. Сообщите, что случилось, и мы уточним условия выезда.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-16">
          {services.map((item, index) => (
            <div key={index} className="flex gap-6 border-t border-brand-rule py-8">
              <div className="text-[#ad3c00] pt-0.5 shrink-0">{item.icon}</div>
              <div>
                <h3 className="mb-3 text-brand-black">{item.title}</h3>
                <p className="max-w-[430px] text-sm leading-[1.75]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="transport-strip mt-5">
          <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-[3px] shrink-0">
            <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
            <path d="M15 18H9"/>
            <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
            <circle cx="17" cy="18" r="2"/>
            <circle cx="7" cy="18" r="2"/>
          </svg>
          <article>
            <h3>Доставка с СВХ</h3>
            <p>Заберём автомобиль со склада временного хранения и доставим в любую точку Беларуси.</p>
          </article>
          <article>
            <h3>Междугородняя перевозка</h3>
            <p>Перевезём автомобиль по Беларуси. Для поездки в Россию отдельно согласуем маршрут и стоимость.</p>
          </article>
        </div>
      </div>
    </section>
  );
}