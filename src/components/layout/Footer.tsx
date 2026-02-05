import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // Используем fade-white для перехода от контента к футеру
    <footer className="section-fade fade-white mt-12 transition-colors duration-300">
      <div className="mx-auto max-w-[82rem] px-4 sm:px-6 lg:px-8">
        
        {/* Декоративная линия с градиентом вместо скучного border-t */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />

        <div className="flex flex-col gap-10 py-12 lg:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            
            {/* Левая колонка: Название и Адрес */}
            <div className="max-w-md">
              <Link href="/" className="group inline-flex flex-col">
                <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white transition group-hover:text-blue-600">
                  Центр спортивной борьбы
                </span>
                <span className="text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  им. Бувайсара Сайтиева
                </span>
              </Link>
              
              <div className="mt-6 space-y-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                <p>
                  Чеченская Республика, г. Грозный, Ахматовский район,
                  <br className="hidden sm:block" /> ул. Б.Х. Сайтиева, зд. 9 стр. 1
                </p>
                <div className="flex flex-col gap-1 pt-2 sm:flex-row sm:gap-4">
                  <a href="tel:+79288878019" className="transition hover:text-blue-600 dark:hover:text-blue-400">
                    +7 (928) 887-80-19
                  </a>
                  <span className="hidden opacity-30 sm:inline">|</span>
                  <a href="mailto:chr_cbs@mail.ru" className="transition hover:text-blue-600 dark:hover:text-blue-400">
                    chr_cbs@mail.ru
                  </a>
                </div>
              </div>
            </div>

            {/* Правая колонка: Навигация */}
            <nav className="flex flex-col gap-6 sm:flex-row sm:gap-12">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">
                  Навигация
                </span>
                <ul className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <li><Link href="/" className="hover:text-blue-600 transition">Главная</Link></li>
                  <li><Link href="/documents" className="hover:text-blue-600 transition">Документы</Link></li>
                  <li><Link href="/contacts" className="hover:text-blue-600 transition">Контакты</Link></li>
                </ul>
              </div>
              
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100">
                  Режим работы
                </span>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Ежедневно: 08:00 – 21:00<br />
                  Без выходных
                </p>
              </div>
            </nav>
          </div>

          {/* Нижняя плашка с копирайтом */}
          <div className="flex flex-col gap-4 border-t border-slate-100 dark:border-slate-800/50 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-400 dark:text-slate-500">
              © {currentYear} ГАУ ЧР «РЦ СБ им. Б.Х. Сайтиева». Все права защищены.
            </p>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-medium uppercase tracking-tight text-slate-400">
                Официальный ресурс
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}