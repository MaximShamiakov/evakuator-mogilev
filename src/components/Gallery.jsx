import { useState } from 'react';

export default function Gallery() {
  // Список всех фотографий. Чтобы добавить новую, просто допишите путь в этот массив.
  const photos = [
    "/works/1.png",
    "/works/2.png",
    // "/works/3.jpg",
    // "/works/4.jpg",
    // "/works/5.jpg",
    // "/works/6.jpg",
    // "/works/7.jpg",
    // "/works/8.jpg",
  ];

  const [isExpanded, setIsExpanded] = useState(false);

  const visiblePhotos = isExpanded ? photos : photos.slice(0, 2);

  return (
    <section className="section bg-brand-black text-white gallery-section">
      <div className="container-custom">
        <div className="section-heading">
          <h2 className="section-title">Наша работа</h2>
          <p>Снимки с реальных вызовов: погрузка, перевозка и помощь на дороге в Могилёве и по Беларуси.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {visiblePhotos.map((src, index) => (
            <div key={index} className="relative overflow-hidden rounded-xl aspect-[4/3] md:aspect-[16/10] bg-gray-800">
              <img
                src={src}
                alt={`Работа ${index + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {photos.length > 2 && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-brand-orange transition-colors"
            >
              {isExpanded ? 'Свернуть' : 'Показать все работы'}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}