import { CONTACTS } from '../data';

export default function Hero() {
  return (
    <section className="relative bg-brand-black text-white overflow-hidden">
      
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
        <img 
          src="/hero-truck.jpg" 
          alt="Эвакуатор" 
          className="w-full h-full object-cover object-[70%_50%]"
        />
        <div 
          className="absolute inset-0" 
          style={{
            background: 'linear-gradient(90deg, rgba(20,20,20,0.92) 0%, rgba(20,20,20,0.78) 36%, rgba(20,20,20,0.15) 62%, rgba(20,20,20,0) 78%), linear-gradient(rgba(20,20,20,0) 78%, rgba(20,20,20,0.7) 100%)'
          }}
        ></div>
      </div>

      <div className="container-custom relative z-10">
        
        {/* Мобильная версия */}
        <div className="lg:hidden flex flex-col pt-[38px]">
          <div className="relative z-10 pb-8">
            <h1 className="font-display italic leading-[1.12] tracking-[-0.03em]" style={{ fontSize: 'clamp(42px, 11vw, 68px)' }}>
              <span className="block">Эвакуатор</span>
              <span className="block">в Могилёве</span>
            </h1>
            
            <p className="text-[#c9c9c1] max-w-[450px] mt-[22px] text-[14px] leading-[1.75]">
              Перевезём автомобиль до 3 тонн по Беларуси. <strong>Вызвать эвакуатор в Могилёве</strong> — круглосуточно, быстро, недорого.
            </p>

            {/* Кнопки: на мобильных в одну колонку, с 640px — в ряд */}
            <div className="flex flex-col gap-[10px] mt-[24px] sm:flex-row">
              <a href={CONTACTS.phoneMainLink} className="button button-primary pointer-events-auto flex-1 min-h-[50px] px-4 text-[13px]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Вызвать эвакуатор
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </a>
              <a href="#services" className="button button-outline !text-white !border-white/40 hover:!bg-white/10 pointer-events-auto flex-1 min-h-[50px] px-4 text-[13px]">
                Услуги и цены
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5V19M5 12L12 19L19 12"/>
                </svg>
              </a>
            </div>

            <a href={CONTACTS.phoneMainLink} className="inline-block mt-[20px] text-[21px] font-extrabold tracking-[-0.02em]">
              {CONTACTS.phoneMain}
            </a>

            <div className="flex gap-[10px] mt-[16px]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9c9c1" strokeWidth="2" className="mt-0.5 shrink-0">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
              <div>
                <strong className="block text-[12px] font-bold leading-[1.5] text-white">Подача от 20 минут</strong>
                <span className="block text-[12px] text-[#c9c9c1] max-w-[300px] mt-0.5">Время зависит от адреса и дорожной обстановки</span>
              </div>
            </div>
          </div>

          <div className="relative -mx-4 sm:-mx-6 w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] h-[300px] sm:h-[400px] mt-4">
             <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-transparent z-10 h-16 top-0 w-full"></div>
             <img 
              src="/hero-truck.jpg" 
              alt="Эвакуатор" 
              className="w-full h-full object-cover object-[78%_50%]"
            />
            <div className="absolute bottom-0 left-0 w-full z-20 flex items-center justify-between gap-5 h-[58px] px-4 border-t border-white/20 text-[10px] text-[#c9c9c1] bg-brand-black/80 backdrop-blur-sm">
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Могилёв, Беларусь
              </span>
              <span className="ml-auto hidden sm:block">Эвакуация и помощь на дороге</span>
              <a href="#services" className="grid place-items-center w-10 h-10">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5V19M5 12L12 19L19 12"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Десктопная версия (без изменений) */}
        <div className="hidden lg:flex relative flex-col min-h-[720px] pt-[62px]">
          <div className="pointer-events-none pb-12">
            <h1 className="font-display italic leading-[1.07] tracking-[-0.035em]" style={{ fontSize: 'clamp(56px, 6.8vw, 96px)' }}>
              <span className="block">Эвакуатор</span>
              <span className="block">в Могилёве</span>
            </h1>
            
            <p className="text-[#c9c9c1] max-w-[390px] mt-7 text-base leading-[1.7]">
              Перевезём автомобиль до 3 тонн по Беларуси и с выездом в Россию. <strong>Вызвать эвакуатор в Могилёве</strong> можно круглосуточно — <strong>быстро, срочно, недорого</strong>. На связи 24/7.
            </p>

            <div className="flex flex-wrap gap-3 mt-[30px] max-w-[490px]">
              <a href={CONTACTS.phoneMainLink} className="button button-primary pointer-events-auto">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Вызвать эвакуатор
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </a>
              <a href="#services" className="button button-outline !text-white !border-white/40 hover:!bg-white/10 pointer-events-auto">
                Услуги и цены
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5V19M5 12L12 19L19 12"/>
                </svg>
              </a>
            </div>

            <a href={CONTACTS.phoneMainLink} className="inline-block mt-[22px] text-[18px] font-extrabold tracking-[-0.02em] pointer-events-auto">
              {CONTACTS.phoneMain}
            </a>

            <div className="flex gap-[10px] mt-[22px]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9c9c1" strokeWidth="2" className="mt-0.5 shrink-0">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
              <div>
                <strong className="block text-[13px] font-bold leading-[1.5] text-white">Подача от 20 минут</strong>
                <span className="block text-[11px] text-[#c9c9c1] max-w-[280px] mt-0.5">Время зависит от адреса и дорожной обстановки</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-5 h-[70px] mt-auto border-t border-white/20 text-[12px] text-[#c9c9c1]">
            <span className="flex items-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Могилёв, Беларусь
            </span>
            <span className="ml-auto mr-8">Эвакуация и помощь на дороге</span>
            <a href="#services" className="grid place-items-center w-11 h-11">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5V19M5 12L12 19L19 12"/>
              </svg>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}