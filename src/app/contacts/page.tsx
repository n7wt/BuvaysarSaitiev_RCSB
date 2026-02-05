import { Mail, MapPin, Phone, User, Hotel, Clock } from "lucide-react";

export const metadata = {
  title: "Контакты · Центр спортивной борьбы им. Бувайсара Сайтиева",
};

export default function ContactsPage() {
  return (
    // section-fade для мягкого наложения на паттерн фона
    <main className="section-fade fade-white min-h-screen transition-colors duration-300">
      <div className="mx-auto max-w-[82rem] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        
        {/* Шапка страницы */}
        <header className="max-w-3xl mb-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Наши <span className="text-blue-600">контакты</span>
          </h1>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 sm:text-lg leading-relaxed">
            Мы всегда на связи. Свяжитесь с нами для организации тренировочных сборов, 
            бронирования номеров или по общим вопросам работы центра.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          
          <div className="space-y-8">
            {/* Акцентный блок: Гостиница */}
            <section className="relative overflow-hidden rounded-[2rem] border-2 border-blue-600 bg-white dark:bg-slate-900 p-6 shadow-xl sm:p-8">
              {/* Декоративное свечение для гостиничного блока */}
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-600/10 blur-3xl" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="rounded-2xl bg-blue-600 p-3 text-white shadow-lg shadow-blue-500/30">
                    <Hotel className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Бронирование гостиницы</h2>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Размещение делегаций и атлетов</p>
                  </div>
                </div>
                
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">Отдел бронирования:</p>
                    <div className="flex flex-col gap-2">
                      <a href="tel:+79287401604" className="text-base font-semibold text-slate-900 dark:text-slate-200 hover:text-blue-600 transition-colors">
                        +7 (928) 740-16-04 <span className="text-xs font-normal text-slate-500">(Алисхан)</span>
                      </a>
                      <a href="tel:+79220487402" className="text-base font-semibold text-slate-900 dark:text-slate-200 hover:text-blue-600 transition-colors">
                        +7 (922) 048-74-02 <span className="text-xs font-normal text-slate-500">(Умар)</span>
                      </a>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">Электронная почта:</p>
                    <a href="mailto:cbs_hotel@mail.ru" className="inline-block text-base font-semibold text-slate-900 dark:text-slate-200 hover:text-blue-600 transition-colors">
                      cbs_hotel@mail.ru
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Сетка основных контактов */}
            <section className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 p-6 backdrop-blur-sm transition-all hover:border-blue-200 dark:hover:border-blue-900">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3 text-blue-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Наш адрес</h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 leading-snug">
                      Грозный, Ахматовский р-н,<br /> ул. Б.Х. Сайтиева, 9с1
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 p-6 backdrop-blur-sm transition-all hover:border-blue-200 dark:hover:border-blue-900">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3 text-blue-600">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Режим работы</h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Ежедневно: 08:00 – 21:00<br />
                      Без выходных
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 p-6 backdrop-blur-sm transition-all hover:border-blue-200 dark:hover:border-blue-900">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3 text-blue-600">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Приемная ЦСБ</h3>
                    <a href="tel:+79288878019" className="mt-1 block text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors">
                      +7 (928) 887-80-19 <span className="font-normal text-slate-500">(Лиана)</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 p-6 backdrop-blur-sm transition-all hover:border-blue-200 dark:hover:border-blue-900">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-3 text-blue-600">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Email центра</h3>
                    <a href="mailto:chr_csb@mail.ru" className="mt-1 block text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors">
                      chr_csb@mail.ru
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Руководство */}
            <div className="flex items-center gap-4 px-6 py-4 rounded-3xl bg-slate-900 text-white dark:bg-blue-600/20 dark:border dark:border-blue-500/30">
              <User className="h-5 w-5 text-blue-400" />
              <div className="text-sm">
                <span className="text-slate-400 dark:text-blue-300/60 font-medium">Директор центра:</span>
                <span className="ml-2 font-bold tracking-wide">Галаев Магомед‑Эмин Харонович</span>
              </div>
            </div>
          </div>

          {/* Карта */}
          <aside className="space-y-4">
            <div className="sticky top-24 overflow-hidden rounded-[2.5rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-2xl">
              <div className="relative overflow-hidden rounded-[2rem]">
                <iframe
                  title="Карта — Центр спортивной борьбы им. Бувайсара Сайтиева"
                  src="https://yandex.ru/map-widget/v1/?ll=45.747536%2C43.321056&mode=search&ol=biz&oid=169002240578&z=17"
                  className="h-[500px] w-full border-0 grayscale-[0.2] dark:invert dark:hue-rotate-180 dark:contrast-75"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-slate-900 dark:text-white">Как нас найти</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Центральный вход расположен со стороны ул. Сайтиева. Для спортивных делегаций и гостей гостиницы предусмотрена охраняемая парковка на территории комплекса.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}