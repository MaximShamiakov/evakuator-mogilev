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
            <p className="mt-4 hidden md:block">
              <strong>Вызвать эвакуатор в Могилёве</strong> можно круглосуточно — <strong>быстро, срочно, недорого</strong>. Работаем по всей Беларуси, возможен выезд в Россию. Помощь на дороге, после ДТП, перевозка автомобилей.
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

            <div className="messengers-block">
              <span className="messengers-label">Мессенджеры для связи:</span>
              <div className="messengers-icons">
                <a href={CONTACTS.messengers.viber} target="_blank" rel="noopener noreferrer" aria-label="Viber" className="messenger-icon messenger-viber">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                    <path d="M11.4 2C6.3 2 3 5.4 3 10.1c0 2.6 1.2 4.8 3.3 6.3v3.2c0 .4.4.6.7.4l2.6-1.7c.6.1 1.2.2 1.8.2 5.1 0 8.4-3.4 8.4-8.1S16.5 2 11.4 2zm4.4 11.2c-.2.5-.9 1-1.5 1.1-.4.1-.9.1-1.5-.1-2.1-.7-3.8-2.3-4.7-4.3-.3-.6-.4-1.3-.2-1.9.1-.5.5-.9.9-1.1.3-.1.6 0 .8.3l.8 1.3c.1.2.1.4 0 .6l-.4.6c-.1.2-.1.4 0 .5.5.8 1.2 1.4 2 1.8.2.1.4 0 .5-.1l.5-.5c.2-.2.4-.2.6-.1l1.4.7c.3.2.4.5.3.8z"/>
                  </svg>
                </a>
                <a href={CONTACTS.messengers.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="messenger-icon messenger-telegram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                    <path d="M21.9 4.3 18.7 19c-.2 1-.9 1.3-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1L18 6.4c.4-.3-.1-.5-.6-.2L7.7 12.3l-4.9-1.5c-1.1-.4-1.1-1.1.2-1.6L20.5 2.6c.9-.3 1.7.2 1.4 1.7z"/>
                  </svg>
                </a>
                <a href={CONTACTS.messengers.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="messenger-icon messenger-whatsapp">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                    <path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.4 1.3 4.9L2 22l5.3-1.4c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm5.3 14.2c-.2.6-1.2 1.2-1.7 1.2-.4.1-.9.1-1.5-.1-2.2-.8-3.9-2.4-4.8-4.4-.3-.6-.4-1.3-.2-1.9.1-.5.5-.9.9-1.1.3-.1.6 0 .8.3l.8 1.3c.1.2.1.4 0 .6l-.4.6c-.1.2-.1.4 0 .5.5.8 1.2 1.4 2 1.8.2.1.4 0 .5-.1l.5-.5c.2-.2.4-.2.6-.1l1.4.7c.3.2.4.5.3.8z"/>
                  </svg>
                </a>
              </div>
            </div>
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