"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion, AnimatePresence } from "framer-motion";

type Slide = {
  id: number;
  title: string;
  subtitle: string;
  image: string;
};

const SLIDES: Slide[] = [
  {
    id: 0,
    title: "Центр мирового уровня",
    subtitle: "Тренировочный зал на 8 ковров и трибуны на 2000 зрителей.",
    image: "/images/маты.jpg",
  },
  {
    id: 1,
    title: "Профессиональная подготовка",
    subtitle:
      "Современный медико‑восстановительный центр и тренажёрный зал для атлетов.",
    image: "/images/building1.jpg",
  },
  {
    id: 2,
    title: "Комфорт для атлетов",
    subtitle: "Гостиничный блок на 120 мест и столовая на базе комплекса.",
    image: "/images/tribuna.jpg",
  },
];

const AUTOPLAY_DELAY = 5000;

export function MainCarousel() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      skipSnaps: false,
    },
    [Autoplay({ delay: AUTOPLAY_DELAY, stopOnInteraction: true })],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  const scrollPrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
  }, [emblaApi]);

  const activeSlide = SLIDES[selectedIndex] ?? SLIDES[0];

  return (
    // Применяем fade-slate и transition для плавности
    <section className="section-fade fade-slate transition-colors duration-300">
      <div className="mx-auto max-w-[82rem] px-4 pb-10 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        <div
          ref={emblaRef}
          // Рамка адаптируется под темную тему, фон остается темным для контраста фото
          className="relative overflow-hidden rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-slate-900 shadow-xl"
        >
          <div className="flex">
            {SLIDES.map((slide) => (
              <div
                key={slide.id}
                className="relative min-w-0 flex-[0_0_100%]"
              >
                <div className="relative h-[350px] w-full overflow-hidden sm:h-[450px] lg:h-[520px]">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    loading={slide.id === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-[10s] ease-linear group-hover:scale-110"
                    style={{
                        // Эффект легкого зума при простое (опционально)
                        transform: 'scale(1.05)'
                    }}
                  />
                  {/* Затемнение для читаемости текста */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                </div>
              </div>
            ))}
          </div>

          {/* Контент поверх слайдов */}
          <div className="pointer-events-none absolute inset-0 flex items-end">
            <div className="pointer-events-auto flex w-full flex-col gap-6 px-6 pb-8 sm:px-12 sm:pb-12 lg:flex-row lg:items-end lg:justify-between">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, ease: "circOut" }}
                  className="max-w-2xl text-white"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400 sm:text-[0.7rem]">
                    ЦЕНТР СПОРТИВНОЙ БОРЬБЫ
                  </p>
                  <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                    {activeSlide.title}
                  </h2>
                  <p className="mt-3 text-sm text-slate-200/90 sm:text-lg leading-relaxed">
                    {activeSlide.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Управление */}
              <div className="flex items-center justify-between gap-6 lg:flex-col lg:items-end">
                {/* Индикаторы (Dots) */}
                <div className="flex items-center gap-2.5">
                  {SLIDES.map((slide, index) => {
                    const isActive = index === selectedIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => scrollTo(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-10 bg-blue-500"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                        aria-label={`Перейти к слайду ${index + 1}`}
                      />
                    );
                  })}
                </div>

                {/* Кнопки Навигации */}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={scrollPrev}
                    className="group inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 dark:bg-slate-800/40 text-white backdrop-blur-md border border-white/20 dark:border-slate-700 transition-all hover:bg-blue-600 hover:border-blue-500 active:scale-90"
                    aria-label="Предыдущий слайд"
                  >
                    <span className="text-2xl transition-transform group-hover:-translate-x-0.5">‹</span>
                  </button>
                  <button
                    type="button"
                    onClick={scrollNext}
                    className="group inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 dark:bg-slate-800/40 text-white backdrop-blur-md border border-white/20 dark:border-slate-700 transition-all hover:bg-blue-600 hover:border-blue-500 active:scale-90"
                    aria-label="Следующее фото"
                  >
                    <span className="text-2xl transition-transform group-hover:translate-x-0.5">›</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}