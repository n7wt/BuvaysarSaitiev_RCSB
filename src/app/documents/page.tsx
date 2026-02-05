import fs from "fs";
import path from "path";
import { Download, FileText, Scale, AlertCircle } from "lucide-react";

type DocumentConfig = {
  id: string;
  fileName: string;
  title: string;
  description: string;
};

const ALL_DOCUMENTS: DocumentConfig[] = [
  {
    id: "ustav",
    fileName: "ustav.pdf",
    title: "Устав учреждения",
    description: "Основные положения и цели деятельности центра.",
  },
  {
    id: "polozhenie",
    fileName: "polozhenie.pdf",
    title: "Положение о центре спортивной борьбы",
    description:
      "Организация тренировочного процесса, порядок проведения сборов и соревнований.",
  },
  {
    id: "rules",
    fileName: "pravila.pdf",
    title: "Правила внутреннего распорядка",
    description: "Регламент для спортсменов, тренеров и гостей комплекса.",
  },
];

function getExistingDocuments(): DocumentConfig[] {
  const docsDir = path.join(process.cwd(), "public", "uploads", "docs");
  
  // Проверка существования папки, чтобы не было ошибок при сборке
  if (!fs.existsSync(docsDir)) return [];

  return ALL_DOCUMENTS.filter((doc) => {
    const fullPath = path.join(docsDir, doc.fileName);
    return fs.existsSync(fullPath);
  });
}

export const metadata = {
  title: "Документы · Центр спортивной борьбы им. Бувайсара Сайтиева",
};

export default function DocumentsPage() {
  const documents = getExistingDocuments();

  return (
    // section-fade fade-white обеспечивает плавный переход от шапки к паттерну фона
    <main className="section-fade fade-white min-h-screen transition-colors duration-300">
      <div className="mx-auto max-w-[82rem] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        
        {/* Заголовок страницы */}
        <header className="max-w-3xl mb-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Документы <span className="text-blue-600">центра</span>
          </h1>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 sm:text-lg leading-relaxed">
            Официальная нормативно-правовая база ГАУ ЧР «РЦ СБ им. Б.Х. Сайтиева». 
            Все файлы доступны для скачивания в формате PDF.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-3">
          
          {/* Левая колонка: Список документов */}
          <section className="lg:col-span-2 space-y-4">
            {documents.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 px-6 py-16 text-center backdrop-blur-sm">
                <div className="rounded-2xl bg-amber-50 dark:bg-amber-900/20 p-4 text-amber-600 dark:text-amber-500">
                  <AlertCircle className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">
                    Документы на обновлении
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                    Актуальные версии файлов загружаются администрацией. Пожалуйста, зайдите позже.
                  </p>
                </div>
              </div>
            ) : (
              documents.map((doc) => (
                <article
                  key={doc.id}
                  className="group flex flex-col gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5 transition-all hover:shadow-md hover:border-blue-200 dark:hover:border-blue-900 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1 rounded-xl bg-blue-50 dark:bg-blue-900/20 p-3 text-blue-600 dark:text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                        {doc.title}
                      </h2>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {doc.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center">
                    <a
                      href={`/uploads/docs/${doc.fileName}`}
                      download
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-blue-600 dark:hover:bg-blue-700 active:scale-95 sm:w-auto"
                    >
                      <Download className="h-4 w-4" />
                      PDF
                    </a>
                  </div>
                </article>
              ))
            )}
          </section>

          {/* Правая колонка: Реквизиты */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 shadow-sm backdrop-blur-md">
              <div className="flex items-center gap-3 mb-6">
                <div className="rounded-lg bg-slate-900 dark:bg-slate-800 p-2 text-white">
                  <Scale className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Реквизиты
                </h2>
              </div>
              
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Полное наименование
                  </dt>
                  <dd className="mt-1 font-medium text-slate-900 dark:text-slate-200 leading-snug">
                    ГАУ ЧР «РЦ СБ им. Б.Х. Сайтиева»
                  </dd>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">ИНН</dt>
                    <dd className="mt-1 font-mono text-slate-900 dark:text-slate-200">2014045943</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">ОГРН</dt>
                    <dd className="mt-1 font-mono text-slate-900 dark:text-slate-200">1252000005718</dd>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Юридический адрес</dt>
                  <dd className="mt-1 text-slate-600 dark:text-slate-400 leading-relaxed">
                    364024, Чеченская Республика, г. Грозный, Ахматовский р-н, ул. Б.Х. Сайтиева, зд. 9 стр. 1
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}