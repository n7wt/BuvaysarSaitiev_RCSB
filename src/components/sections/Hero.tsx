import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    // Используем fade-slate, так как Hero начинается со светло-серого градиента
    <section className="section-fade fade-slate relative overflow-hidden border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      
      {/* Декоративное пятно подстраиваем под темную тему */}
      <div className="absolute right-0 top-0 -mr-24 -mt-24 h-[500px] w-[500px] rounded-full bg-blue-50 dark:bg-blue-900/20 blur-3xl" />
      
      <div className="relative mx-auto grid max-w-[82rem] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8 lg:py-24">
        
        <div className="relative z-10 lg:col-span-7">
          <h1 className="mt-8 text-balance text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl lg:text-6xl">
            Центр спортивной борьбы <br />
            <span className="text-blue-600 dark:text-blue-500 italic">им. Бувайсара Сайтиева</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 sm:text-xl">
            Главная арена для подготовки чемпионов в Грозном. Профессиональная инфраструктура 
            мирового класса для тренировок, восстановления и достижения высших результатов.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/contacts"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-blue-200 dark:shadow-blue-900/40 transition-all hover:bg-blue-700 active:scale-95"
            >
              Связаться с центром
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/documents"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-8 py-4 text-base font-bold text-slate-700 dark:text-slate-200 transition-all hover:border-blue-300 dark:hover:border-blue-700 active:scale-95"
            >
              Документы
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[450px] lg:max-w-none">
            {/* Рамка под фото */}
            <div className="absolute -bottom-6 -left-6 h-full w-full rounded-3xl border-2 border-blue-100 dark:border-blue-900/30" />
     
            <div className="relative overflow-hidden rounded-3xl bg-slate-200 dark:bg-slate-800 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.2)]">
              <img 
                src="/images/buvaysar.jpg" 
                alt="Бувайсар Сайтиев" 
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                style={{ minHeight: '550px' }} 
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 dark:from-slate-950/60 via-transparent to-transparent" />
              
              {/* Плашка с именем */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 dark:bg-slate-900/90 p-4 backdrop-blur-md border border-white/20 dark:border-slate-800 shadow-lg">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-50">Бувайсар Сайтиев</p>
                <p className="text-xs text-blue-600 dark:text-blue-400 font-medium text-pretty">3-х кратный олимпийский чемпион</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}