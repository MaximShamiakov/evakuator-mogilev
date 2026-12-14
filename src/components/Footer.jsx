import { Link } from 'react-router-dom';
// import { CONTACTS } from '../data';

export default function Footer() {
  return (
    <footer className="site-footer bg-white">
      <div className="container-custom">
        <div className="footer-inner">
          <Link to="/" className="brand">
            <img src="/logo-truck.webp" alt="Эвакуатор 24/7" className="brand-mark" />
            <div className="brand-name">
              <strong>Эвакуатор 24/7</strong>
              <span>Могилёв и Беларусь</span>
            </div>
          </Link>

          <p>
            <span>Эвакуация автомобилей до 3 тонн</span>
            © 2026 Эвакуатор 24/7
            {/* Если нужен email в подвале — раскомментируйте строку ниже */}
            {/* <span><a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a></span> */}
          </p>

          <nav>
            <a href="/#services">Услуги</a>
            <a href="/#price">Стоимость</a>
            <a href="/#contacts">Контакты</a>
            <Link to="/rekvizity">Реквизиты</Link>
          </nav>

          <a href="#top" className="back-top" aria-label="Наверх">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19V5M5 12L12 5L19 12"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}