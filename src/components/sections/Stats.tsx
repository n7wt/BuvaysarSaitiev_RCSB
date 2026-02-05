import { Trophy, Baby, CalendarDays } from "lucide-react";

const items = [
  {
    icon: Trophy,
    title: "Профессиональный спорт",
    value: "База для сборных",
    description:
      "Идеальные условия для проведения учебно-тренировочных сборов и подготовки к чемпионатам самого высокого уровня.",
  },
  {
    icon: Baby,
    title: "Детско-юношеский спорт",
    value: "Школа борьбы",
    description: 
      "Формируем будущих чемпионов с раннего возраста под руководством квалифицированного тренерского состава.",
  },
  {
    icon: CalendarDays,
    title: "Спортивные события",
    value: "Турниры «под ключ»",
    description: "Проведение соревнований всероссийского и международного масштаба на современной арене с полным медиа-сопровождением.",
  },
];

export function Stats() {
  return (
    // Добавляем section-fade fade-white для градиентов по бокам
    <section className="section-fade fade-white transition-colors duration-300">
      <div className="mx-auto max-w-[82rem] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
          Возможности нашего центра
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
          Мы объединяем традиции академической школы борьбы и передовые технологии 
          подготовки для достижения выдающихся результатов.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              // Настраиваем карточки для темной темы
              className="flex flex-col gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-6 transition-all hover:border-blue-200 dark:hover:border-blue-500/50 hover:shadow-md"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20">
                <item.icon className="h-6 w-6" />
              </div>
              <div className="mt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {item.title}
                </p>
                <p className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}