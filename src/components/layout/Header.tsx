"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/documents", label: "Документы" },
  { href: "/contacts", label: "Контакты" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  // Предотвращаем рендер иконок до монтирования (hydration mismatch)
  const currentTheme = mounted ? resolvedTheme : "light";

  return (
    <>
      {/* Overlay для мобильного меню */}
      <div
        className={`fixed inset-0 z-[9998] bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 sm:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMenu}
      />

      <header
        className={`sticky top-0 z-[10000] w-full border-b transition-all duration-300 backdrop-blur-md 
        ${scrolled 
          ? 'bg-white/90 dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 shadow-sm' 
          : 'bg-white dark:bg-slate-950 border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          
          {/* Логотип и название */}
          <Link href="/" onClick={closeMenu} className="flex items-center gap-3 group">
            <div className="relative h-10 w-10 shrink-0">
              <img
                src="/images/gerb.png"
                alt="Герб"
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110 dark:brightness-110 dark:contrast-125"
              />
            </div>
            <div className="flex flex-col">
              {/* Исправлен цвет: text-slate-900 (light) | dark:text-white */}
              <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-300">
                Центр спортивной борьбы
              </span>
              <span className="text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400 font-medium transition-colors duration-300">
                им. Бувайсара Сайтиева
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-6">
            {/* Десктопная навигация */}
            <nav className="hidden items-center gap-8 text-sm font-medium sm:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative py-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center border-l border-slate-200 dark:border-slate-800 ml-2 pl-4 sm:ml-0 transition-colors duration-300">
              {/* Кнопка переключения темы */}
              <button
                onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
                className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-95"
                aria-label="Переключить тему"
              >
                {!mounted ? (
                  <div className="h-5 w-5" /> 
                ) : currentTheme === "dark" ? (
                  <Sun className="h-5 w-5 text-yellow-500" />
                ) : (
                  <Moon className="h-5 w-5 text-slate-600" />
                )}
              </button>

              {/* Кнопка Бургера */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="ml-2 flex p-2 text-slate-600 dark:text-slate-300 transition-colors hover:text-blue-600 dark:hover:text-blue-400 sm:hidden"
                aria-label="Меню"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Мобильное меню */}
        <div
          className={`fixed inset-x-0 top-[65px] z-[9999] bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-2xl transition-all duration-300 ease-in-out sm:hidden ${
            isOpen
              ? "translate-y-0 opacity-100 visible"
              : "-translate-y-4 opacity-0 invisible"
          }`}
        >
          <nav className="flex flex-col p-4 pb-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                /* Исправлен цвет: text-slate-900 (light) | dark:text-slate-100 */
                className="flex items-center justify-between rounded-xl px-4 py-4 text-lg font-semibold text-slate-900 dark:text-slate-100 active:bg-slate-50 dark:active:bg-slate-900 transition-colors duration-200"
              >
                {link.label}
                <span className="text-blue-600 dark:text-blue-400">→</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}