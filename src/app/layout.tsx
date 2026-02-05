import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "next-themes";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Центр спортивной борьбы им. Бувайсара Сайтиева",
  description:
    "Современный центр спортивной борьбы в г. Грозный для профессиональной подготовки борцов и проведения соревнований уровня Чемпионата России.",
  icons: {
    icon: '/favicon.ico', 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning нужен на html для корректной работы next-themes
    <html lang="ru" suppressHydrationWarning>
      <body className={`${montserrat.variable} font-sans antialiased transition-colors duration-300`}>
        {/* attribute="class" — добавляет класс .dark к <html>
            disableTransitionOnChange={false} — позволяет CSS переходам работать при смене темы
        */}
        <ThemeProvider 
          attribute="class" 
          defaultTheme="light" 
          enableSystem={true}
          disableTransitionOnChange={false}
        >
          <div className="flex min-h-screen flex-col relative z-10">
            <Header />
            <main className="flex-1 w-full max-w-[82rem] mx-auto">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}