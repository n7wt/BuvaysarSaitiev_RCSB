import { Dumbbell, Hotel, Utensils, Stethoscope, Clock, Zap } from "lucide-react";

export function Infrastructure() {
  const items = [
    {
      icon: Dumbbell,
      title: "Тренажёрный зал (487 м²)",
      desc: "Силовое и кардио-оборудование для подготовки борцов.",
    },
    {
      icon: Hotel,
      title: "Гостиница на 120 мест",
      desc: "Размещение команд и тренерского штаба в апартаментах.",
    },
    {
      icon: Utensils,
      title: "Спортивная столовая",
      desc: "Организованное питание с учетом тренировочных режимов.",
    },
    {
      icon: Stethoscope,
      title: "Восстановление",
      desc: "Медицинская диагностика и зоны реабилитации.",
    },
  ];

  return (
    // Используем fade-slate для плавного перехода серого фона в паттерн
    <section className="section-fade fade-slate transition-colors duration-300">
      <div className="mx-auto max-w-[82rem] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          
          {/* Левая часть: Карточки инфраструктуры */}
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
              Инфраструктура для результата
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              Комплекс спроектирован как автономная экосистема. Спортсмены тренируются, питаются и восстанавливаются в одном здании, не тратя время на дорогу.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {items.map((item, idx) => (
                <div key={idx} className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5 transition-all hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Правая часть: Синий блок графика */}
          <aside className="space-y-6">
            <div className="rounded-3xl bg-blue-600 p-8 text-white shadow-xl shadow-blue-200 dark:shadow-blue-900/20">
              <div className="flex items-center gap-3 border-b border-blue-500 pb-4">
                <Clock className="h-5 w-5 text-blue-200" />
                <h3 className="text-lg font-bold">Тренировочный график</h3>
              </div>
              
              <div className="mt-6 space-y-5">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-200">Режим работы</p>
                  <p className="text-sm leading-relaxed text-blue-50">
                    До <span className="font-bold">6 смен ежедневно</span>. От утренних ОФП до специализированных вечерних тренировок.
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-200">Логистика</p>
                  <div className="flex items-start gap-3">
                    <Zap className="mt-1 h-4 w-4 shrink-0 text-yellow-400" />
                    <p className="text-sm leading-relaxed italic text-blue-50">
                      «Путь из номера на ковер занимает менее 2-х минут — это сохраняет концентрацию атлетов».
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-xs leading-relaxed text-blue-100/80">
                    Гибкая схема позволяет сборным и детским группам тренироваться параллельно без потери качества.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 text-center transition-colors">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                База сертифицирована для проведения сборов международного уровня
              </p>
            </div>
          </aside>

        </div>
      </div>
    </section>
  );
}