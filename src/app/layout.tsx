import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://arina-school.local"),
  title: {
    default: "Арина — интернет-магазин школьной формы",
    template: "%s — Арина"
  },
  description:
    "Школьная форма для девочек и мальчиков: футболки, шорты, юбки-шорты, куртки. Новороссийск. Доставка и возврат.",
  openGraph: {
    title: "Арина — интернет-магазин школьной формы",
    description:
      "Школьная форма для девочек и мальчиков: футболки, шорты, юбки-шорты, куртки. Новороссийск.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-dvh">
        <Header />
        <main className="min-h-[calc(100dvh-320px)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

