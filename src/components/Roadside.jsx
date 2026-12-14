import { CONTACTS } from '../data';

export default function Roadside() {
  const helpItems = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="m11 7-3 5h4l-3 5"/>
          <path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935"/>
          <path d="M22 14v-4"/>
          <path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936"/>
        </svg>
      ),
      title: "Прикурить автомобиль",
      desc: "Помощь при разряженном аккумуляторе.",
    },
    {
      icon: (
        <svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="10"/>
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
        </svg>
      ),
      title: "Заменить колесо",
      desc: "Помощь с заменой колеса на дороге.",
    },
    {
      icon: (
        <svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      ),
      title: "Помочь с домкратом",
      desc: "Условия работы уточним по вашей ситуации.",
    },
  ];

  return (
    <section className="section bg-brand-black text-white">
      <div className="container-custom">
        <div className="roadside-layout">
          <div className="roadside-copy">
            <h2 className="section-title">
              Иногда достаточно <span>помощи на месте</span>
            </h2>
            <p>
              Сел аккумулятор или спустило колесо? Позвоните и опишите ситуацию. Уточним, какая помощь нужна и сколько она будет стоить.
            </p>
            {/* Ссылка теперь ведёт на дополнительный номер */}
            <a href={CONTACTS.phoneExtraLink} className="button !text-white !border-[#66665f] hover:!bg-brand-orange hover:!text-brand-black hover:!border-brand-orange">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Обсудить помощь на дороге
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
            </a>
          </div>

          <div className="roadside-list">
            {helpItems.map((item, index) => (
              <article key={index}>
                <span className="text-brand-orange mt-[3px] shrink-0">{item.icon}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="facts">
          <div>
            <strong>24/7</strong>
            <span>На связи каждый день</span>
          </div>
          <div>
            <strong><small>от</small> 20 <small>мин</small></strong>
            <span>Ориентировочная подача*</span>
          </div>
          <div>
            <strong><small>до</small> 3 <small>т</small></strong>
            <span>Масса вашего автомобиля</span>
          </div>
        </div>

        <p className="facts-note">*Время зависит от адреса и дорожной обстановки.</p>
      </div>
    </section>
  );
}