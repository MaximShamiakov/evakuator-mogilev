import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from 'react-router-dom';
import { CONTACTS } from '../data';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) dialog.showModal();
    else dialog.close();
  }, [isOpen]);

  useEffect(() => {
    if (location.pathname === '/' && location.state?.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location]);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-brand-rule">
      <div className="container-custom">
        <div className="flex items-center justify-between h-[82px] xl:h-[92px]">
          
          <Link to="/" className="flex items-center gap-2 xl:gap-2.5 shrink-0">
            <img src="/logo-truck.webp" alt="Эвакуатор 24/7" className="w-[95px] xl:w-[120px] h-auto" />
            <div className="leading-tight">
              <div className="font-extrabold text-[15px] lg:text-[16px] xl:text-[18px] tracking-[-0.035em] whitespace-nowrap">
                Эвакуатор 24/7
              </div>
              <span className="block text-[8px] lg:text-[9px] xl:text-[10px] font-medium text-brand-muted mt-1 tracking-[0.025em] whitespace-nowrap">
                Могилёв и Беларусь
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex flex-1 items-center justify-center gap-3 xl:gap-[26px] text-[13px] xl:text-[14px] font-semibold mx-4">
            <Link to="/" state={{ scrollTo: 'services' }} className="flex items-center min-h-[44px] hover:underline whitespace-nowrap">Услуги</Link>
            <Link to="/" state={{ scrollTo: 'price' }} className="flex items-center min-h-[44px] hover:underline whitespace-nowrap">Стоимость</Link>
            <Link to="/" state={{ scrollTo: 'geo' }} className="flex items-center min-h-[44px] hover:underline whitespace-nowrap">География</Link>
            <Link to="/" state={{ scrollTo: 'gallery' }} className="flex items-center min-h-[44px] hover:underline whitespace-nowrap">Фото</Link>
            <Link to="/" state={{ scrollTo: 'faq' }} className="flex items-center min-h-[44px] hover:underline whitespace-nowrap">Вопросы</Link>
            <Link to="/" state={{ scrollTo: 'contacts' }} className="flex items-center min-h-[44px] hover:underline whitespace-nowrap">Контакты</Link>
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <div className="text-right">
              <a href={CONTACTS.phoneMainLink} className="block text-[15px] xl:text-[17px] font-extrabold tracking-[-0.025em] whitespace-nowrap">
                {CONTACTS.phoneMain}
              </a>
              <span className="flex items-center justify-end gap-[4px] xl:gap-[7px] text-[9px] xl:text-[11px] text-brand-muted whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span> Круглосуточно
              </span>
            </div>
            
            <a
              href={CONTACTS.phoneMainLink}
              className="button button-dark !min-h-[40px] xl:!min-h-[44px] !px-3 !py-2 xl:!px-3.5 xl:!py-2.5 !text-[12px] xl:!text-[13px] !gap-2 hidden min-[1400px]:inline-flex shrink-0"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Вызвать
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2 sm:gap-4 shrink-0">
            <div className="hidden sm:block text-right">
              <a href={CONTACTS.phoneMainLink} className="block text-[15px] font-extrabold tracking-[-0.025em] text-brand-black whitespace-nowrap">
                {CONTACTS.phoneMain}
              </a>
              <span className="flex items-center justify-end gap-[4px] text-[9px] text-brand-muted whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange"></span> Круглосуточно
              </span>
            </div>
            <a href={CONTACTS.phoneMainLink} className="sm:hidden grid place-items-center w-10 h-10 rounded-full hover:bg-gray-100 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </a>
            <button
              className="grid place-items-center min-w-[42px] min-h-[42px] border border-brand-rule rounded hover:bg-gray-50 transition"
              onClick={() => setIsOpen(true)}
              aria-label="Меню"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12H21M3 6H21M3 18H21"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <dialog ref={dialogRef} className="mobile-menu lg:hidden" onClose={() => setIsOpen(false)}>
        <div className="menu-surface">
          <div className="menu-top">
            <span>Меню</span>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition" aria-label="Закрыть меню">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6L18 18"/>
              </svg>
            </button>
          </div>
          
          {/* Мобильное меню: уже есть «Фото», но проверим порядок */}
          <nav>
            <Link to="/" state={{ scrollTo: 'services' }} onClick={() => setIsOpen(false)} className="flex justify-between items-center border-b border-brand-rule py-[17px] text-xl font-semibold">Услуги <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg></Link>
            <Link to="/" state={{ scrollTo: 'price' }} onClick={() => setIsOpen(false)} className="flex justify-between items-center border-b border-brand-rule py-[17px] text-xl font-semibold">Стоимость <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg></Link>
            <Link to="/" state={{ scrollTo: 'geo' }} onClick={() => setIsOpen(false)} className="flex justify-between items-center border-b border-brand-rule py-[17px] text-xl font-semibold">География <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg></Link>
            <Link to="/" state={{ scrollTo: 'gallery' }} onClick={() => setIsOpen(false)} className="flex justify-between items-center border-b border-brand-rule py-[17px] text-xl font-semibold">Фото <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg></Link>
            <Link to="/" state={{ scrollTo: 'faq' }} onClick={() => setIsOpen(false)} className="flex justify-between items-center border-b border-brand-rule py-[17px] text-xl font-semibold">Вопросы <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg></Link>
            <Link to="/" state={{ scrollTo: 'contacts' }} onClick={() => setIsOpen(false)} className="flex justify-between items-center border-b border-brand-rule py-[17px] text-xl font-semibold">Контакты <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg></Link>
          </nav>

          <div className="menu-contact">
            <p>Круглосуточно, без выходных</p>
            <a href={CONTACTS.phoneMainLink}>{CONTACTS.phoneMain}</a>
            <a href={CONTACTS.phoneMainLink} className="button button-primary w-full">
              Вызвать эвакуатор
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7H7M17 7V17"/></svg>
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}