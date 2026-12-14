import { CONTACTS } from '../data';

export default function Contact() {
  return (
    <section id="contacts" className="section bg-brand-gray contacts-section">
      <div className="container-custom">
        <div className="contacts-layout">
          <div>
            <h2 className="section-title">
              Нужен эвакуатор? <span>Мы на связи.</span>
            </h2>
            <p>
              Позвоните. Уточним стоимость, время подачи и поможем с перевозкой автомобиля.
            </p>
            <div className="contact-hours">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span>
              {CONTACTS.workHours}
            </div>
          </div>

          <div className="contact-phones">
            <a href={CONTACTS.phoneMainLink}>
              <span>Основной телефон</span>
              <strong>{CONTACTS.phoneMain}</strong>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
              <small>Позвонить и вызвать эвакуатор</small>
            </a>
            <a href={CONTACTS.phoneExtraLink}>
              <span>Дополнительный телефон</span>
              <strong>{CONTACTS.phoneExtra}</strong>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
              <small>Позвонить по дополнительному номеру</small>
            </a>
          </div>

          <div className="contacts-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            Могилёв и вся Беларусь. Выезд в Россию.
          </div>
        </div>
      </div>
    </section>
  );
}