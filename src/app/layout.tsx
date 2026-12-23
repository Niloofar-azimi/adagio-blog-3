
import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "مجله آداجیو",
    template: "%s | مجله آداجیو",
  },
  description: "مجله آداجیو؛ دنیای موسیقی، مد و فرهنگ.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[var(--font-vazirmatn)]">
        <Navbar/>
         <main className="flex-1">
    {children}
  </main>
        <Footer/>
      </body>
    </html>
  );
}
