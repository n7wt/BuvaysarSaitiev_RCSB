import { Bed, ArrowRight, CheckCircle2, Coffee, Star, Building2 } from "lucide-react";
import Link from "next/link";

export function Architecture() {
  return (
    // Добавляем section-fade fade-white и адаптивный фон
    <section className="section-fade fade-white transition-colors duration-300">
      <div className="mx-auto max-w-[82rem] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        
        {/* Основной темный блок: добавляем border для темной темы, чтобы он выделялся на фоне body */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 dark:bg-slate-900/40 border border-transparent dark:border-slate-800 shadow-2xl">
          
          {/* Декоративные элементы фона */}
          <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-blue-600/20 to-transparent" />
          <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-500/10 blur-[100px]" />

          <div className="relative grid items-center gap-10 px-8 py-16 lg:grid-cols-2 lg:gap-16 lg:p-20">
            
            {/* Левая сторона: Описание */}
            <div className="z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-4 py-1.5 text-xs font-semibold text-blue-400 ring-1 ring-blue-400/30">
                <Building2 className="h-4 w-4" />
                Инфраструктура комплекса
              </div>
              
              <h2 className="mt-8 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Современный <br />
                <span className="text-blue-500">гостиничный блок</span>
              </h2>
              
              <p className="mt-6 text-lg leading-relaxed text-slate-400 dark:text-slate-300">
                Интегрированный в структуру центра блок проживания на 120 мест. 
                Мы спроектировали пространство так, чтобы атлеты могли полностью 
                сосредоточиться на подготовке, имея доступ к отдыху и питанию в минуте от ковра.
              </p>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {[
                  { icon: Bed, title: "120 мест", desc: "Уютные номера" },
                  { icon: Coffee, title: "Питание", desc: "Собственная столовая" },
                  { icon: Star, title: "VIP-сервис", desc: "Для почетных гостей" },
                  { icon: CheckCircle2, title: "Командный блок", desc: "Размещение целых сборных" },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="rounded-lg bg-slate-800 dark:bg-slate-700/50 p-2 text-blue-500 dark:text-blue-400">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{item.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Правая сторона: Карточка CTA */}
            <div className="relative">
              <div className="group relative overflow-hidden rounded-3xl bg-slate-800/50 p-1 backdrop-blur-sm">
                {/* Внутренняя плашка */}
                <div className="rounded-[1.4rem] bg-slate-900 dark:bg-slate-950 p-8 lg:p-10">
                  <h3 className="text-2xl font-bold text-white">Размещение в гостинице</h3>
                  <p className="mt-4 text-slate-400 dark:text-slate-400 text-sm leading-relaxed">
                    Инфраструктура гостиничного блока полностью адаптирована под требования спортивных делегаций. 
                    Мы обеспечиваем оперативное размещение и комфортную среду.
                  </p>
                  
                  <div className="mt-10 space-y-4">
                    <Link
                      href="/contacts"
                      className="group flex items-center justify-center gap-3 rounded-2xl bg-blue-600 px-8 py-5 text-base font-bold text-white transition-all hover:bg-blue-700 hover:shadow-[0_0_30px_rgba(37,99,235,0.3)] active:scale-[0.98]"
                    >
                      Связаться для бронирования
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                    
                    <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-600">
                      <div className="h-px w-8 bg-slate-800" />
                      <span className="text-[10px] uppercase tracking-widest font-bold">cbs_hotel@mail.ru</span>
                      <div className="h-px w-8 bg-slate-800" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Декоративное "свечение" под карточкой */}
              <div className="absolute -right-4 -bottom-4 -z-10 h-32 w-32 rounded-full bg-blue-600/20 blur-2xl dark:bg-blue-500/10" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}