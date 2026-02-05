"use client";

import { useState } from "react";

type GalleryItem = {
  title: string;
  description: string;
  image: string;
  fit?: "cover" | "contain";
};

const galleryItems: GalleryItem[] = [
  {
    title: "Спортивный зал",
    description: "Главный зал центра с борцовскими коврами и зоной трибун.",
    image: "/images/маты.jpg",
    fit: "cover",
  },
  {
    title: "Трибуны на 1 965 зрителей",
    description: "Комфортные зрительские места с отличной обзорностью для болельщиков и гостей.",
    image: "/images/tribuna.jpg",
    fit: "contain",
  },
  {
    title: "Фасад комплекса",
    description: "Современный архитектурный облик центра спортивной борьбы им. Бувайсара Сайтиева.",
    image: "/images/цсб-им-сайтиева2.jpg",
    fit: "cover",
  },
];

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = galleryItems[activeIndex];

  return (
    // Применяем fade-white и расширяем до 82rem для синхронности с Header
    <section className="section-fade fade-white transition-colors duration-300">
      <div className="mx-auto max-w-[82rem] px-4 py-12 sm:px-6 lg:px-8 lg:py-20 motion-safe:animate-[fade-in_0.7s_ease-out_forwards]">
        <div className="space-y-4">
          {/* Главное изображение */}
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-black shadow-lg transition-transform duration-700 ease-out motion-safe:hover:scale-[1.01]">
            <div
              key={activeItem.image}
              className="aspect-[16/9] w-full bg-black motion-safe:animate-[fade-in_0.6s_ease-out]"
            >
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className={`h-full w-full ${
                  activeItem.fit === "contain" ? "object-contain" : "object-cover"
                } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                loading="lazy"
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

            {/* Текстовая подпись на фото */}
            <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
                <h3 className="text-xl font-bold text-white sm:text-2xl">{activeItem.title}</h3>
                <p className="mt-2 text-sm text-slate-200 max-w-xl">{activeItem.description}</p>
            </div>

            {/* Кнопки навигации */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between px-3 sm:px-4">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + galleryItems.length) % galleryItems.length,
                  )
                }
                className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700 active:scale-90 sm:h-11 sm:w-11"
                aria-label="Предыдущее фото"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % galleryItems.length)
                }
                className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700 active:scale-90 sm:h-11 sm:w-11"
                aria-label="Следующее фото"
              >
                ›
              </button>
            </div>
          </div>

          {/* Миниатюры */}
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {galleryItems.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group flex min-w-[140px] flex-col overflow-hidden rounded-2xl border transition-all ${
                    isActive
                      ? "border-blue-500 ring-2 ring-blue-500/20"
                      : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-200 dark:hover:border-blue-800"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-black">
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`h-full w-full ${
                        item.fit === "contain" ? "object-contain" : "object-cover"
                      } ${isActive ? 'opacity-100' : 'opacity-60'} transition-all duration-500 group-hover:scale-105 group-hover:opacity-100`}
                      loading="lazy"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}