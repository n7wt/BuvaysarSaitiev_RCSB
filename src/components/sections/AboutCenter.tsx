import { ShieldCheck, Target, Users } from "lucide-react";

export function AboutCenter() {
  return (
    // Добавляем section-fade fade-white для мягкого наложения на фоновый паттерн
    <section className="section-fade fade-white transition-colors duration-300">
      <div className="mx-auto max-w-[82rem] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-4xl">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
            О спортивном центре
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400 sm:text-xl">
            Центр имени Бувайсара Сайтиева — это{" "}
            <span className="text-slate-900 dark:text-slate-100 font-medium">20 000 м²</span>{" "}
            профессиональной территории, спроектированной по стандартам
            Чемпионата России для подготовки атлетов высшего уровня.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Блок 1: Масштаб арены */}
            <div className="space-y-3 group">
              <div className="flex items-center gap-3 text-blue-600 dark:text-blue-500">
                <Target className="h-5 w-5 transition-transform group-hover:scale-110" />
                <h3 className="font-bold uppercase tracking-wider text-sm text-slate-900 dark:text-slate-100">
                  Мощности арены
                </h3>
              </div>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Главная арена вмещает{" "}
                <span className="font-semibold text-slate-900 dark:text-slate-200">
                  8 ковров одновременно
                </span>
                . Зал принимает до 128 борцов в смену, работая в 6 потоков
                ежедневно.
              </p>
            </div>

            {/* Блок 2: Система подготовки */}
            <div className="space-y-3 group">
              <div className="flex items-center gap-3 text-blue-600 dark:text-blue-500">
                <Users className="h-5 w-5 transition-transform group-hover:scale-110" />
                <h3 className="font-bold uppercase tracking-wider text-sm text-slate-900 dark:text-slate-100">
                  Тренировочный режим
                </h3>
              </div>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Отлаженная система, где потоки разделены по возрасту и
                квалификации. Это исключает очереди на отработку приемов и
                перегруженность залов.
              </p>
            </div>

            {/* Блок 3: Зрители и Локация */}
            <div className="space-y-3 group">
              <div className="flex items-center gap-3 text-blue-600 dark:text-blue-500">
                <ShieldCheck className="h-5 w-5 transition-transform group-hover:scale-110" />
                <h3 className="font-bold uppercase tracking-wider text-sm text-slate-900 dark:text-slate-100">
                  Инфраструктура
                </h3>
              </div>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Трибуны на{" "}
                <span className="font-semibold text-slate-900 dark:text-slate-200">
                  1 965 зрителей
                </span>
                . Удобная логистика в Ахматовском районе Грозного и отсутствие
                внешних отвлекающих факторов.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}